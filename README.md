# My Portfolio (Copy)

This is a code bundle for My Portfolio (Copy). The original project is available at https://www.figma.com/design/5wq720XXOlAE9My0UYs6m3/My-Portfolio--Copy-.

## Running the code

This project uses **pnpm** (pinned via the `packageManager` field).

Run `pnpm install` to install the dependencies.

Run `pnpm dev` to start the development server.

Run `pnpm build` to create a production build in `dist/`.
Run `pnpm preview` to serve the production build locally.

## Notes

- Dependency overrides and the approved native build scripts (`esbuild`, `@tailwindcss/oxide`) are configured in `pnpm-workspace.yaml`, since pnpm 10+ no longer reads the `pnpm` field in `package.json`.
- `guidelines/Guidelines.md` is the place to record project conventions for AI tooling.
