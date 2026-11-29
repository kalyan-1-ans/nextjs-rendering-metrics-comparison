import * as migration_20261125_004154_initial from './20261125_004154_initial'
import * as migration_20261125_013723_small_bites_content from './20261125_013723_small_bites_content'
import * as migration_20261125_014646_expand_recipe_filters from './20261125_014646_expand_recipe_filters'
import * as migration_20261125_021203_grouped_recommendation_preferences from './20261125_021203_grouped_recommendation_preferences'
import * as migration_20261128_142051_about_section_paragraphs from './20261128_142051_about_section_paragraphs'
import * as migration_20261129_000000_recipe_browser_page_size from './20261129_000000_recipe_browser_page_size'
import * as migration_20261129_193212_auth_pages from './20261129_193212_auth_pages'
import * as migration_20261129_193702_auth_validation_messages from './20261129_193702_auth_validation_messages'
import * as migration_20261129_195759_auth_result_messages from './20261129_195759_auth_result_messages'

export const migrations = [
  {
    up: migration_20261125_004154_initial.up,
    down: migration_20261125_004154_initial.down,
    name: '20261125_004154_initial',
  },
  {
    up: migration_20261125_013723_small_bites_content.up,
    down: migration_20261125_013723_small_bites_content.down,
    name: '20261125_013723_small_bites_content',
  },
  {
    up: migration_20261125_014646_expand_recipe_filters.up,
    down: migration_20261125_014646_expand_recipe_filters.down,
    name: '20261125_014646_expand_recipe_filters',
  },
  {
    up: migration_20261125_021203_grouped_recommendation_preferences.up,
    down: migration_20261125_021203_grouped_recommendation_preferences.down,
    name: '20261125_021203_grouped_recommendation_preferences',
  },
  {
    up: migration_20261128_142051_about_section_paragraphs.up,
    down: migration_20261128_142051_about_section_paragraphs.down,
    name: '20261128_142051_about_section_paragraphs',
  },
  {
    up: migration_20261129_000000_recipe_browser_page_size.up,
    down: migration_20261129_000000_recipe_browser_page_size.down,
    name: '20261129_000000_recipe_browser_page_size',
  },
  {
    up: migration_20261129_193212_auth_pages.up,
    down: migration_20261129_193212_auth_pages.down,
    name: '20261129_193212_auth_pages',
  },
  {
    up: migration_20261129_193702_auth_validation_messages.up,
    down: migration_20261129_193702_auth_validation_messages.down,
    name: '20261129_193702_auth_validation_messages',
  },
  {
    up: migration_20261129_195759_auth_result_messages.up,
    down: migration_20261129_195759_auth_result_messages.down,
    name: '20261129_195759_auth_result_messages',
  },
]
