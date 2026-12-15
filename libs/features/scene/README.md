# Scene

The app's root, `/scene`, opens the last course on the ladder or Open ground on a
first visit. Edit a deck, compare five starts and race the best. Free play opens
`/scene?scene=the-twenty` with twenty units, the tool rail, selection, instruments,
trials and saved compositions. The shelf also offers three demos. A `tool` query
opens free play with the requested tool.

A lazy sub-app: `@dotln-angular/scene` exports only `sceneRoutes`, and test kits come from
`@dotln-angular/scene/testing`.

Read [the scene architecture](../../../docs/dev-reference/architecture/scene.md) and
[the scene rules](../../../docs/ai-reference/scene-rules.md).

Run `npx nx test scene` and `npx nx lint scene`.
