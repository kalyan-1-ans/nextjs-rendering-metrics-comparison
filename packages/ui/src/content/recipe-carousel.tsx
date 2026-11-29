'use client'

// Adapted from shadcn/ui's Base carousel. See LICENSE.shadcn.
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useId,
  useSyncExternalStore,
  type ComponentProps,
} from 'react'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { Icon } from '../brand/icon'
import { IconButtonBase } from '../lib/icon-button-base'

type RecipeCarouselContextValue = {
  carouselRef: UseEmblaCarouselType[0]
  viewportId: string
  scrollPrevious: () => void
  scrollNext: () => void
  canScrollPrevious: boolean
  canScrollNext: boolean
}

const RecipeCarouselContext = createContext<RecipeCarouselContextValue | null>(null)

function useRecipeCarousel() {
  const context = useContext(RecipeCarouselContext)
  if (!context) {
    throw new Error('RecipeCarousel parts must be used within RecipeCarousel.')
  }
  return context
}

type AccessibleName =
  | { 'aria-label': string; 'aria-labelledby'?: string }
  | { 'aria-label'?: string; 'aria-labelledby': string }

export type RecipeCarouselProps = Omit<
  ComponentProps<'section'>,
  'className' | 'role' | 'aria-roledescription'
> &
  AccessibleName

/* oxlint-disable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-static-element-interactions -- Named carousel regions support arrow keys alongside their native navigation buttons. */
export function RecipeCarousel({
  children,
  onKeyDown,
  tabIndex = 0,
  ...props
}: RecipeCarouselProps) {
  const viewportId = useId()
  const [carouselRef, api] = useEmblaCarousel({
    align: 'start',
    loop: false,
    slidesToScroll: 1,
    breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
  })
  const subscribe = useCallback(
    (onChange: () => void) => {
      api?.on('select', onChange)
      api?.on('reInit', onChange)
      return () => {
        api?.off('select', onChange)
        api?.off('reInit', onChange)
      }
    },
    [api],
  )
  const getSnapshot = useCallback(
    () => (api?.canScrollPrev() ? 1 : 0) | (api?.canScrollNext() ? 2 : 0),
    [api],
  )
  const navigationState = useSyncExternalStore(subscribe, getSnapshot, () => 0)
  const canScrollPrevious = Boolean(navigationState & 1)
  const canScrollNext = Boolean(navigationState & 2)
  const scrollPrevious = useCallback(() => api?.scrollPrev(), [api])
  const scrollNext = useCallback(() => api?.scrollNext(), [api])

  return (
    <RecipeCarouselContext.Provider
      value={{
        carouselRef,
        viewportId,
        scrollPrevious,
        scrollNext,
        canScrollPrevious,
        canScrollNext,
      }}
    >
      <section
        {...props}
        data-slot="recipe-carousel"
        aria-roledescription="carousel"
        tabIndex={tabIndex}
        className="grid min-w-0 grid-cols-[1fr_2.75rem_2.75rem_1fr] items-center gap-x-3 gap-y-4 lg:grid-cols-[2.75rem_minmax(0,1fr)_2.75rem]"
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (
            event.defaultPrevented ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey ||
            (event.target instanceof HTMLElement &&
              event.target.closest('input, textarea, select, [contenteditable="true"]'))
          ) {
            return
          }
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            scrollPrevious()
          } else if (event.key === 'ArrowRight') {
            event.preventDefault()
            scrollNext()
          }
        }}
      >
        {children}
      </section>
    </RecipeCarouselContext.Provider>
  )
}
/* oxlint-enable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-static-element-interactions */

export type RecipeCarouselContentProps = Omit<ComponentProps<'div'>, 'className'>

export function RecipeCarouselContent({ children, ...props }: RecipeCarouselContentProps) {
  const { carouselRef, viewportId } = useRecipeCarousel()
  const slides = Children.toArray(children)
  return (
    <div
      id={viewportId}
      ref={carouselRef}
      data-slot="recipe-carousel-viewport"
      className="col-span-full row-start-1 min-w-0 overflow-hidden lg:col-span-1 lg:col-start-2"
    >
      <div
        {...props}
        data-slot="recipe-carousel-content"
        className="-ml-4 flex touch-pan-y touch-pinch-zoom"
      >
        {slides.map((slide, index) =>
          isValidElement<RecipeCarouselItemProps>(slide)
            ? cloneElement(slide, {
                'aria-label': slide.props['aria-label'] ?? `${index + 1} of ${slides.length}`,
              })
            : slide,
        )}
      </div>
    </div>
  )
}

export type RecipeCarouselItemProps = Omit<
  ComponentProps<'div'>,
  'className' | 'role' | 'aria-roledescription'
>

/* oxlint-disable jsx-a11y/prefer-tag-over-role -- Carousel slides use a labeled group; form and document grouping elements do not describe a slide. */
export function RecipeCarouselItem(props: RecipeCarouselItemProps) {
  return (
    <div
      {...props}
      data-slot="recipe-carousel-item"
      role="group"
      aria-roledescription="slide"
      className="flex min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-1/2 lg:basis-1/3 [&>*]:w-full"
    />
  )
}
/* oxlint-enable jsx-a11y/prefer-tag-over-role */

export type RecipeCarouselControlProps = Omit<
  ComponentProps<'button'>,
  'className' | 'children' | 'dangerouslySetInnerHTML'
>

function RecipeCarouselControl({
  previous = false,
  disabled,
  onClick,
  'aria-label': label,
  ...props
}: RecipeCarouselControlProps & { previous?: boolean }) {
  const { viewportId, scrollPrevious, scrollNext, canScrollPrevious, canScrollNext } =
    useRecipeCarousel()
  const canScroll = previous ? canScrollPrevious : canScrollNext
  return (
    <IconButtonBase
      {...props}
      data-slot={previous ? 'recipe-carousel-previous' : 'recipe-carousel-next'}
      variant="ghost"
      type="button"
      aria-label={label ?? (previous ? 'Previous recipe' : 'Next recipe')}
      aria-controls={viewportId}
      className={
        previous
          ? 'col-start-2 row-start-2 touch-manipulation rounded-full border-border bg-background text-primary lg:col-start-1 lg:row-start-1'
          : 'col-start-3 row-start-2 touch-manipulation rounded-full border-border bg-background text-primary lg:row-start-1'
      }
      disabled={disabled || !canScroll}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) {
          if (previous) {
            scrollPrevious()
          } else {
            scrollNext()
          }
        }
      }}
    >
      <Icon icon={previous ? ArrowLeftIcon : ArrowRightIcon} />
    </IconButtonBase>
  )
}

export function RecipeCarouselPrevious(props: RecipeCarouselControlProps) {
  return <RecipeCarouselControl {...props} previous />
}

export function RecipeCarouselNext(props: RecipeCarouselControlProps) {
  return <RecipeCarouselControl {...props} />
}
