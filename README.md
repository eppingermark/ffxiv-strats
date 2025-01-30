# FFXIV Raid Wiki

## Setup

Make sure to install dependencies:

```bash
# npm
npm i

# bun
bun i
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# bun
bun run dev
```

## Info

The site itself is built on Nuxt.

Strat pages are found under pages/strats/(category)/(fight).vue

Example: pages/strats/u/uwu.vue (u = ultimate, uwu = ultima weapon ultimate)

Those use one basic layout found under layouts/strat-pages.vue. Most things can be just copied over or if you really feel like doing it yourself most more complicated stuff is a component found under components.

## fight_simulator

Found under fight_simulator this is what powers the "powerpoint"-like fight explanations. This was made to be modular, technically you can use this on any website. components/strat/fight was made to connect this to Vue.

How it works basically:

1. Create a new FightSimulator object.
2. Here you can set the background image using .setBaseplateImage() or additional CSS classes for it using .setBaseplateClasses.
3. Using .addWaymarks you can add waymarks (1,2,3,4,a,b,c,d), those are static and *never* change.
4. Using .addEntity you can add new entities to simulator, these are dynamic and can move around/cast/rotate/tethered/marked/etc. This is what you use if you want to define new enemies and players.
5. Using .addTether/.addMarkers you can add tethers/markers that can be activated later
6. Now you can add "steps" those are seperate slides. Steps have an id, title, description and action. Inside the action function the current simulator instance gets passed and can be used to .getEntities, or .getTethers, etc. though if you are defining entities and steps in a single file the simulator updates the passed entity meaning you can reuse those variables and not have to always check if they really "exist"
7. Inside of steps you can use stuff like .addAOE which will display various aoe types (LineAOE, CircleAOE, DonutAOE, etc) or update entity/tether/marker/etc. properties directly. The actual display of the entity gets handled automatically, meaning if you want to move an entity you just do entity.position = Vector2.from(50, 50) for example.
8. Once you are done defining your steps, call .changeStep(entryStepId) to define the step you see first (not using this leads to undefined behaviour)
9. .apply on a parent div to finish up, this will then create the baseplate, aoeCanvas, entities and markers, and also start handling the resizing etc.

Disclaimers:
Using .add functions after .apply is *undefined behaviour* we'd throw an error but maybe someone will find use for this. That said if you run into errors or unintentional side effects thats on you.
(How would i make an Add appear mid-fight for example? Create it at the start with active: false, turn active = true on the step they spawn)
