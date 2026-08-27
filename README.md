# Embervale

A **fictional MUD** used as the [Mudlet Web](https://github.com/Mudlet/mudlet-web)
white-label showcase. Everything here is brand configuration: a custom landing (caldera night,
rising embers), a custom `ember` theme (default, picker limited to two), a restyled
toolbar with a brand button (`Roll d20` → raises a Lua event), and a bundled Lua
package that draws the whole "game" UI — vitals gauges, a location label, the
Chronicle window — simulated client-side with no server attached.

```bash
yarn            # installs @mudlet/mudlet-web from npm
yarn build      # packs pkg/ into embervale.mpackage + builds the app
yarn preview    # or: yarn dev
```

See [BRANDED_BUILDS.md](https://github.com/Mudlet/mudlet-web/blob/master/docs/BRANDED_BUILDS.md)
for the `BrandConfig` reference this repo demonstrates.

License: GPL-2.0-or-later (Mudlet Web bundles Mudlet's GPL Lua).
