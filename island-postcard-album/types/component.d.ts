/** DOM selectors for the Island Postcard Album panel. These are not a network API. */
export type ControlId = "position" | "move" | "caption" | "save-caption" | "layout" | "bookmark-name" | "bookmark" | "bookmarks" | "restore" | "undo";
export type OutputId = "summary" | "gallery" | "album" | "status";
export type ComponentSlug = "island-postcard-album";
export type FixtureAction = {kind: "click"; selector: string} | {kind: "value"; selector: string; value: string};
export interface ExampleScenario {
  component: ComponentSlug;
  title: string;
  description: string;
  actions: FixtureAction[];
  expected: {selector: string; text: string};
}
export interface InitialControlState {
  value: string | null;
  checked: boolean | null;
  disabled: boolean;
}
export interface InitialState {
  summary: string;
  status: string;
  controls: Partial<Record<ControlId, InitialControlState>>;
}
