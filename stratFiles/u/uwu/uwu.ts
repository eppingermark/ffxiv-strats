import { ArcAOE, CircleAOE, DonutAOE, LineAOE } from "~/fight_simulator/Aoe";
import Entity from "~/fight_simulator/Entity";
import type FightSimulator from "~/fight_simulator/main";
import Marker from "~/fight_simulator/Marker";
import Tether from "~/fight_simulator/Tether";
import Vector2 from "~/fight_simulator/Vector2";

export const uwuProgressData = [
  {
    title: "Phase 1: Garuda",
    color: "#15803d",
    image: "/assets/bosses/garuda.png",
    percentage: 18,
    id: "garuda",
    hasSim: true
  },
  {
    title: "Phase 2: Ifrit",
    color: "#b91c1c",
    image: "/assets/bosses/ifrit.png",
    percentage: 18,
    id: "ifrit",
    hasSim: true
  },
  {
    title: "Phase 3: Titan",
    color: "#a16207",
    image: "/assets/bosses/titan.png",
    percentage: 18,
    id: "titan",
    hasSim: true
  },
  {
    title: "Intermission",
    color: "#3f3f46",
    image: "",
    percentage: 8,
    id: "intermission",
    hasSim: true
  },
  {
    title: "Phase 4: Ultima Weapon",
    color: "#1d4ed8",
    image: "/assets/bosses/ultima-weapon.png",
    percentage: 38,
    id: "ultima",
    hasSim: true
  },
];

export const garudaAttacks = [
  {
    name: "Splistream",
    image: "/assets/attacks/slipstream.png",
    type: "Physical",
    content: /*html*/ `
    <p>
      A casted frontal cone AOE on the main threat that locks in once the
      cast starts. Dodgable by moving to the sides/behind the boss once you
      see the cast bar. Stuns you and does a lot of damage if you get hit.
    </p>
    `,
  },
  {
    name: "Wicked Wheel",
    image: "/assets/attacks/wicked-wheel.png",
    type: "Physical",
    content: /*html*/ `
    <p>A casted point blank AOE. Dodge by stepping out.</p>

    <p>
      <b class="text-yellow-200">Awoken</b>: Does an instant-cast donut AOE.
      Dodge by stepping out then in once the first AOE resolves.
    </p>
    `,
  },
  {
    name: "Mistral Song",
    image: "/assets/attacks/mistral-song.png",
    type: "Magical",
    content: /*html*/ `
    <p>
      Marks a random healer with a
      <span class="text-green-500">green</span> marker. After a couple of
      seconds Garuda turns towards the healer, firing a line
      <b>stack</b> towards them. The first target hit by this attack will
      suffer heavy damage and spawn an AOE at their position. Everyone else
      will suffer moderate damage.
    </p>

    <p>
      To survive this a tank must stand in front of at least two players
      (including the marked healer) and mitigate. Run away from the tanks
      position after to dodge the AOE that gets left behind.
    </p>
    `,
  },
  {
    name: "Mistral Shriek",
    image: "/assets/attacks/mistral-shriek.png",
    type: "Magical",
    content: /*html*/ `
    <p>Raidwide that deals high damage.</p>
    `,
  },
  {
    name: "Aerial Blast",
    image: "/assets/attacks/aerial-shriek.png",
    type: "Magical",
    content: /*html*/ `
    <p>Raidwide that deals massive damage. Healers may want to shield this.</p>
    `,
  },
  {
    name: "Friction",
    image: "/assets/attacks/friction.png",
    type: "Magical",
    content: /*html*/ `
    <p>
      Garuda selects a <b>random</b> player to cast Friction on.
      After the cast finishes a stack marker hits at the position of the selected player.
      It is recommended to tightly stack for this so everyone gets hit.
    </p>

    <b>
      This attack grants Thermal Low upon getting hit.
    </b>
    `,
  },
  {
    name: "Downburst",
    image: "/assets/attacks/downburst.png",
    type: "Physical",
    content: /*html*/ `
    <p>
      Untelegraphed, instant tankbuster that deals high damage.
    </p>

    <p>
      <b class="text-yellow-200">Awoken</b>: Instead of a tankbuster this will be a party stack.
    </p>
    `,
  },
  {
    name: "Featherrain",
    image: "/assets/attacks/feather-rain.png",
    type: "Magical",
    content: /*html*/ `
    <p>
      When Garuda screams she will place small AOEs on random players.
      Getting hit will grant a high damage DoT if it won't outright kill you.
      Move away from player positions once you hear the scream to avoid.
    </p>
    `,
  },
  {
    name: "Eye Of The Storm",
    image: "/assets/attacks/eye-of-the-storm.png",
    type: "Magical",
    content: /*html*/ `
    <p>
      Creates a donut AOE covering the edges of the arena.
    </p>
    `,
  }
];

export function UwuMarkers(sim: FightSimulator) {
  sim.addWaymark("1", Vector2.from(50, 50));
  sim.addWaymark("A", Vector2.from(50, 30));
  sim.addWaymark("2", Vector2.from(50, 5));
  sim.addWaymark("3", Vector2.from(18, 18));
  sim.addWaymark("B", Vector2.from(70, 50));
  sim.addWaymark("C", Vector2.from(50, 70));
  sim.addWaymark("D", Vector2.from(30, 50));
  sim.addWaymark("4", Vector2.from(70, 70));
}

export function garudaFight(sim: FightSimulator) {
  const garuda = Entity.from({
    name: "Garuda",
    id: "garuda",
    image: "/assets/icons/garuda.png",
    size: Vector2.from(20, 10),
    position: Vector2.from(50, 20),
    zIndex: 10,
  })
  sim.addEntity(garuda);

  const drk = Entity.from({
    name: "Dark Knight (Main Tank)",
    id: "drk",
    image: "/assets/icons/DarkKnight.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(50, 90),
  })
  sim.addEntity(drk);

  const pld = Entity.from({
    name: "Paladin (Off Tank)",
    id: "pld",
    image: "/assets/icons/Paladin.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(52, 91),
  })
  sim.addEntity(pld);

  const whm = Entity.from({
    name: "White Mage",
    id: "whm",
    image: "/assets/icons/WhiteMage.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(53, 95),
  })
  sim.addEntity(whm);

  const sch = Entity.from({
    name: "Scholar",
    id: "sch",
    image: "/assets/icons/Scholar.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(47, 94),
  })
  sim.addEntity(sch);

  const drg = Entity.from({
    name: "Dragoon (M1)",
    id: "drg",
    image: "/assets/icons/Dragoon.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(54, 87),
  })
  sim.addEntity(drg);

  const mnk = Entity.from({
    name: "Monk (M2)",
    id: "mnk",
    image: "/assets/icons/Monk.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(46, 89),
  })
  sim.addEntity(mnk);

  const brd = Entity.from({
    name: "Bard",
    id: "brd",
    image: "/assets/icons/Bard.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(52, 85),
  })
  sim.addEntity(brd);

  const smn = Entity.from({
    name: "Summoner",
    id: "smn",
    image: "/assets/icons/Summoner.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(43, 93),
  })
  sim.addEntity(smn);

  const satin1 = Entity.from({
    name: "Satin Plume",
    id: "satin1",
    image: "/assets/icons/garuda-satin.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(75, 15),
    active: false,
  })
  sim.addEntity(satin1);

  const satin2 = Entity.from({
    name: "Satin Plume",
    id: "satin2",
    image: "/assets/icons/garuda-satin.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(48, 69),
    active: false,
  })
  sim.addEntity(satin2);

  const satin3 = Entity.from({
    name: "Satin Plume",
    id: "satin3",
    image: "/assets/icons/garuda-satin.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(53, 3),
    active: false,
  })
  sim.addEntity(satin3);

  const satin4 = Entity.from({
    name: "Satin Plume",
    id: "satin4",
    image: "/assets/icons/garuda-satin.png",
    size: Vector2.from(5, 5),
    position: Vector2.from(47, 80),
    active: false,
  })
  sim.addEntity(satin4);

  const spiny = Entity.from({
    name: "Spiny Plume",
    id: "spiny",
    image: "/assets/icons/garuda-spiny.png",
    size: Vector2.from(7, 7),
    position: Vector2.from(23, 54),
    active: false,
  })
  sim.addEntity(spiny);

  const suparna = Entity.from({
    name: "Suparna",
    id: "suparna",
    image: "/assets/icons/garuda.png",
    size: Vector2.from(15, 7),
    position: Vector2.from(30, 50),
    active: false,
  })
  sim.addEntity(suparna);

  const chirada = Entity.from({
    name: "Chirada",
    id: "chirada",
    image: "/assets/icons/garuda.png",
    size: Vector2.from(15, 7),
    position: Vector2.from(70, 50),
    active: false,
  })
  sim.addEntity(chirada);

  const chiradaTether = Tether.from({
    id: 'chirada',
    first: smn,
    second: chirada,
    color: '#19ff15',
    width: 1,
    active: false
  })
  sim.addTether(chiradaTether)

  const suparnaTether = Tether.from({
    id: 'suparna',
    first: pld,
    second: suparna,
    color: '#19ff15',
    width: 1,
    active: false
  })
  sim.addTether(suparnaTether)

  const schMarker = Marker.from({
    id: 'sch',
    entity: sch,
    color: '#00ff00',
    active: false
  })
  sim.addMarker(schMarker)

  sim.addStep({
    id: "int",
    name: "Pre-Pull",
    exp: "The party discusses nail positions/cleanses. Remember not to pot at Garuda if you are doing Skipfrit (recommended).",
    act: () => {},
  });

  sim.addStep({
    id: "pull",
    name: "Pull",
    exp: "The MT (Dark Knight) pulls Garuda to 1, facing her north. The healers will move to B with the OT between 1 and B.",
    act: () => {
      sim.bulkSetPosition({
        garuda: Vector2.from(50, 50),
        drk: Vector2.from(50, 40),
        pld: Vector2.from(60, 50),
        whm: Vector2.from(68, 52),
        sch: Vector2.from(71, 50),
        mnk: Vector2.from(53, 60),
        drg: Vector2.from(46, 59),
        smn: Vector2.from(31, 58),
        brd: Vector2.from(30, 63),
      });

      garuda.rotation = 180;
    },
  });

  sim.addStep({
    id: "slipstream",
    name: "Slipstream",
    exp: "Garuda casts Slipstream on the MT.",
    act: () => {
      sim.addAOE(
        new ArcAOE({
          at: Vector2.from(50, 50),
          radius: 150,
          direction: 270,
          thickness: 45,
          color: "#ffe715aa",
        })
      );

      sim.bulkSetPosition({
        drk: Vector2.from(36, 44),
      });

      schMarker.active = true
      garuda.cast('Slipstream')
    },
  });

  sim.addStep({
    id: "mistralSong",
    name: "Mistral Song",
    exp: "One of the healers gets marked with a green marker. Garuda turns to them and uses Mistral Song. The DPS should move west a bit to avoid getting hit, the hitbox is quite large.",
    act: () => {
      sim.addAOE(
        new LineAOE({
          from: Vector2.from(50, 50),
          to: Vector2.from(104, 56),
          thickness: 200,
          color: "#ffe715aa",
        })
      );

      garuda.rotation = 280;

      sim.bulkSetPosition({
        drk: Vector2.from(47, 40),
        mnk: Vector2.from(45, 60),
      });
    },
  });

  sim.addStep({
    id: "puddle",
    name: "Puddle",
    exp: "The party evades the puddle left behind by Mistral Song by moving to D. The MT faces Garuda north and prepares for the upcoming Slipstream.",
    act: () => {
      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(60, 50),
          radius: 200,
          color: "#19ff15aa",
        })
      );

      garuda.rotation = 180;
      schMarker.active = false

      sim.bulkSetPosition({
        garuda: Vector2.from(30, 50),
        drk: Vector2.from(30, 40),
        pld: Vector2.from(23, 52),
        sch: Vector2.from(28, 64),
        whm: Vector2.from(31, 65),
        mnk: Vector2.from(26, 57),
        drg: Vector2.from(35, 61),
      });
    },
  });

  sim.addStep({
    id: "adds1",
    name: "Add Spawn 1",
    exp: /*html*/ `
    <p>
        4 purple satin plumes spawn with 1 green spiny plume.
        These will tether to specific players though for the satin plumes this doesn't matter.
        The spiny plume will lock on to whoever rains enmity on it first.
    </p>

    <p>
    DPS should <b>hold off on doing AOE attacks until all the plumes are near the party</b>.
    OT must grab the spiny plume as it will periodically cast tank busters which grant <b>Thermal Low</b>.
    The most consistant way to achieve this is by using Reprisal once the adds are targetable.
    </p>
    `,
    act: () => {
      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(60, 50),
          radius: 200,
          color: "#19ff15aa",
        })
      );

      satin1.active = true;
      satin2.active = true;
      satin3.active = true;
      satin4.active = true;
      spiny.active = true;
    },
  });

  sim.addStep({
    id: "slipstream2",
    name: "Slipstream 2",
    exp: /*html*/ `
    <p>
        The boss casts the promised slipstream while the rest of the party AOEs down the adds.
    </p>

    <p>
        Be very careful not to do too much damage! The Satin plume <b>must</b> grant exactly 2 stacks of Thermal Low to the OT.
    </p>
    `,
    act: () => {
      sim.bulkSetPosition({
        satin1: Vector2.from(31, 57),
        satin2: Vector2.from(33, 60),
        satin3: Vector2.from(29, 62),
        satin4: Vector2.from(30, 61),
        drk: Vector2.from(21, 45),
      });

      sim.addAOE(
        new ArcAOE({
          at: Vector2.from(30, 50),
          radius: 150,
          direction: 270,
          thickness: 45,
          color: "#ffe715aa",
        })
      );

      garuda.cast('Slipstream')
    },
  });

  sim.addStep({
    id: "downburst",
    name: "Downburst",
    exp: /*html*/ `
    <p>
        After the Slipstream the MT must move back to their original position immediately as the untelegraphed, instant-cast tankbuster downburst follows.
    </p>

    <p>
        The satin plumes will also start dying at this point.
    </p>
    `,
    act: () => {
      sim.bulkSetPosition({
        drk: Vector2.from(30, 40),
        pld: Vector2.from(30, 60),
        spiny: Vector2.from(28, 57),
      });

      satin1.active = false;
      satin2.active = false;
      satin3.active = false;
      satin4.active = false;

      sim.addAOE(
        new ArcAOE({
          at: Vector2.from(30, 50),
          radius: 200,
          direction: 270,
          thickness: 67.5,
          color: "#ffe715aa",
        })
      );
    },
  });

  sim.addStep({
    id: "featherRain",
    name: "Feather Rain",
    exp: /*html*/ `
    <p>
        Garuda will scream and jump in the air, becoming untargetable.
        This will also spawn feather rain on random players without a marker which resolve after a second.
        Stack together tightly before this, then move towards the middle once you hear the scream.
    </p>

    <p>
        If the DPS restrained themselves and did too little damage the OT can choose to move to the west to dodge feather rain.
        This will position the spiny plume better for the upcoming bubble.
    </p>
    `,
    act: () => {
      garuda.active = false;
      garuda.rotation = 0;

      sim.bulkSetPosition({
        drk: Vector2.from(50, 40),
        pld: Vector2.from(12, 60),
        mnk: Vector2.from(53, 55),
        drg: Vector2.from(46, 62),
        whm: Vector2.from(49, 62),
        sch: Vector2.from(49, 57),
        brd: Vector2.from(54, 65),
        smn: Vector2.from(50, 59),
        spiny: Vector2.from(25, 60),
      });

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(30, 40),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(30, 60),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(28, 64),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(31, 65),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(26, 57),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(35, 61),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(31, 58),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(30, 63),
          radius: 75,
          color: "#ffe715aa",
        })
      );
    },
  });

  sim.addStep({
    id: "bubble",
    name: "Minstral Shriek & Bubble Spawn",
    exp: /*html*/ `
    <p>
        Garuda will use Minstral Shriek dealing raidwide damage.
        The spiny goes down spawning a bubble.
        This will be marker by an AOE that also does heavy damage so don't stop in too fast.
        OT must completely avoid this bubble for now.
    </p>

    <p>
        The bubble grants you extra resistance to Garudas attacks.
        If the bubble spawns before Minstral Shriek everyone except OT can step into the bubble to mitigate most of the damage.
    </p>
    `,
    act: () => {
      sim.bulkSetPosition({
        garuda: Vector2.from(50, 50),
        pld: Vector2.from(50, 60),
      });

      spiny.active = false;
      garuda.active = true;

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(25, 60),
          radius: 200,
          color: "#ffe715aa",
        })
      );

      garuda.cast('Mistral Shriek')
    },
  });

  sim.addStep({
    id: "moveIntoBubble",
    name: "Move into bubble",
    exp: /*html*/ `
    <p>
        The party moves into the bubble, OT will wait outside until everyone is inside the bubble and sufficiently healed.
        This must happen pretty quick as the first cleanse and move out of OT and both melees must happen before the first friction.
    </p>
    `,
    act: () => {
      sim.bulkSetPosition({
        drk: Vector2.from(35, 64),
        mnk: Vector2.from(37, 59),
        drg: Vector2.from(34, 60),
        whm: Vector2.from(38, 65),
        sch: Vector2.from(39, 58),
        brd: Vector2.from(33, 63),
        smn: Vector2.from(32, 60),
      });

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(25, 60),
          radius: 200,
          color: "#15ff3c29",
        })
      );
    },
  });

  sim.addStep({
    id: "firstCleanse",
    name: "First Cleanse",
    exp: /*html*/ `
    <p>
        The OT goes in and immediately steps out. This causes a heavy hitting raidwide though most of the damage will be blocked by the bubble.
    </p>
    `,
    act: () => {
      sim.bulkSetPosition({
        pld: Vector2.from(40, 62),
      });

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(25, 60),
          radius: 200,
          color: "#15ff3c29",
        })
      );
    },
  });

  sim.addStep({
    id: "firstmoveout",
    name: "First Move Out",
    exp: /*html*/ `
    <p>
        The OT goes out and the melees follow, this must happen before the first friction hits.
    </p>
    `,
    act: () => {
      sim.bulkSetPosition({
        pld: Vector2.from(50, 62),
        drg: Vector2.from(49, 61),
        mnk: Vector2.from(52, 61),
        whm: Vector2.from(41, 65),
        sch: Vector2.from(42, 58),
        brd: Vector2.from(40, 63),
        smn: Vector2.from(39, 60),
        drk: Vector2.from(43, 64),
      });

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(25, 60),
          radius: 200,
          color: "#15ff3c29",
        })
      );
    },
  });

  sim.addStep({
    id: "friction1",
    name: "First Friction",
    exp: /*html*/ `
    <p>
        Friction is a stack targeted on a random player. Stack tightly so everyone gets hit and OT and the melees will get one stack of Thermal Low.
    </p>
    `,
    act: () => {
      sim.bulkAddAOE([
        new CircleAOE({
          at: Vector2.from(25, 60),
          radius: 200,
          color: "#15ff3c29",
        }),
        new CircleAOE({
          at: Vector2.from(49, 61),
          radius: 125,
          color: "#ffe715aa",
        })
      ]);

      garuda.cast('Friction')
    },
  });

  sim.addStep({
    id: "moveout2",
    name: "Second Move Out",
    exp: /*html*/ `
    <p>
        Everyone else will move out after friction hits.
    </p>
    `,
    act: () => {
      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(25, 60),
          radius: 200,
          color: "#15ff3c29",
        })
      );

      sim.bulkSetPosition({
        pld: Vector2.from(50, 62),
        drg: Vector2.from(49, 61),
        mnk: Vector2.from(52, 61),
        whm: Vector2.from(49, 65),
        sch: Vector2.from(50, 58),
        brd: Vector2.from(48, 63),
        smn: Vector2.from(47, 60),
        drk: Vector2.from(51, 64),
      });
    },
  });

  sim.addStep({
    id: "friction2",
    name: "Second Friction",
    exp: /*html*/ `
    <p>
        This friction needs to hit everyone while they are outside the bubble.
    </p>
    `,
    act: () => {
      sim.bulkAddAOE([
        new CircleAOE({
          at: Vector2.from(25, 60),
          radius: 200,
          color: "#15ff3c29",
        }),
        new CircleAOE({
          at: Vector2.from(49, 65),
          radius: 125,
          color: "#ffe715aa",
        })
      ]);

      garuda.cast('Friction')
    },
  });

  sim.addStep({
    id: "cleanse2",
    name: "Second Cleanse",
    exp: /*html*/ `
    <p>
        After the second friction the OT and melees will have 2 stacks of Thermal Low.
        Both the melees must now cleanse their stacks using the bubble.
    </p>

    <p>
      Don't forget that cleansing still causes raidwides that deal massive amounts of damage.
      This is why we discuss who cleanses first and second before the pull and melees will have to wait till the party is sufficiently healed before cleansing.
      The timing is tight but not too tight so don't be afraid to wait a second if you are the second cleanse.
    </p>
    `,
    act: () => {
      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(25, 60),
          radius: 200,
          color: "#15ff3c29",
        })
      );

      drg.position = Vector2.from(40, 61);
    },
  });

  sim.addStep({
    id: "cleanse3",
    name: "Third Cleanse",
    exp: /*html*/ `
    <p>
      After the second friction the OT and melees will have 2 stacks of Thermal Low.
      Both the melees must now cleanse their stacks using the bubble.
    </p>

    <p>
      Don't forget that cleansing still causes raidwides that deal massive amounts of damage.
      This is why we discuss who cleanses first and second before the pull and melees will have to wait till the party is sufficiently healed before cleansing.
      The timing is tight but not too tight so don't be afraid to wait a second if you are the second cleanse.
    </p>
    `,
    act: () => {
      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(25, 60),
          radius: 200,
          color: "#15ff3c29",
        })
      );

      drg.position = Vector2.from(49, 61);
      mnk.position = Vector2.from(42, 61);
    },
  });

  sim.addStep({
    id: "featherRain2",
    name: "Feather Rain 2",
    exp: /*html*/ `
    <p>
      Garuda will cast another Feather Rain after the bubble vanishes.
    </p>
    `,
    act: () => {
      sim.bulkSetPosition({
        pld: Vector2.from(60, 62),
        drg: Vector2.from(59, 57),
        mnk: Vector2.from(31, 61),
        whm: Vector2.from(49, 75),
        sch: Vector2.from(50, 48),
        brd: Vector2.from(38, 73),
        smn: Vector2.from(37, 51),
        drk: Vector2.from(61, 69),
      });

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(50, 62),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(49, 61),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(42, 61),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(49, 65),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(50, 58),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(48, 63),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(47, 60),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(51, 64),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      garuda.active = false;
    },
  });

  sim.addStep({
    id: "aerialblast",
    name: "Aerial Blast",
    exp: /*html*/ `
    <p>
      Stack center to prepare for the Aerial Blast raidwide.
    </p>
    `,
    act: () => {
      garuda.active = true;

      sim.bulkSetPosition({
        pld: Vector2.from(50, 62),
        drg: Vector2.from(49, 61),
        mnk: Vector2.from(52, 61),
        whm: Vector2.from(49, 65),
        sch: Vector2.from(50, 58),
        brd: Vector2.from(48, 63),
        smn: Vector2.from(47, 60),
        drk: Vector2.from(51, 64),
      });

      garuda.cast('Aerial Blast')
    },
  });

  sim.addStep({
    id: "sisters",
    name: "Sisters",
    exp: /*html*/ `
    <p>
      The sisters appear.
    </p>
    `,
    act: () => {
      suparna.active = true;
      chirada.active = true;
    },
  });

  sim.addStep({
    id: "featherRain3",
    name: "Feather Rain 3",
    exp: /*html*/ `
    <p>
      The sisters now cast Feather Rain and disappear.
      This time the party will move on 4 except for the tanks.
      MT should try to keep Garuda in the center by moving north.
      OT should go SW and prepare for a Mistral Song.
    </p>
    `,
    act: () => {
      suparna.active = false;
      chirada.active = false;
      garuda.rotation = 180;

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(50, 62),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(49, 61),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(52, 61),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(49, 65),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(50, 58),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(48, 63),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(47, 60),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(51, 64),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.bulkSetPosition({
        drk: Vector2.from(51, 40),
        pld: Vector2.from(40, 72),
        drg: Vector2.from(70, 73),
        mnk: Vector2.from(73, 67),
        whm: Vector2.from(67, 73),
        sch: Vector2.from(70, 69),
        brd: Vector2.from(70, 71),
        smn: Vector2.from(72, 67),
        garuda: Vector2.from(51, 48),
      });
    },
  });

  sim.addStep({
    id: "donut",
    name: "Eye of the Storm & Wicked Wheel",
    exp: /*html*/ `
    <p>
      Garuda casts eye of the storm then wicked wheel.
      Garuda might have drifted a bit but both are telegraphed so you have time to move even should you be too far in/out.
      The sisters will also reappear, placing themselves on random cardinals.
    </p>
    `,
    act: () => {
      suparna.active = true;
      chirada.active = true;
      garuda.rotation = 0;

      sim.bulkSetPosition({
        drk: Vector2.from(51, 45),
        pld: Vector2.from(40, 72),
        drg: Vector2.from(70, 73),
        mnk: Vector2.from(73, 67),
        whm: Vector2.from(67, 73),
        sch: Vector2.from(70, 69),
        brd: Vector2.from(70, 71),
        smn: Vector2.from(72, 67),
        suparna: Vector2.from(5, 50),
        chirada: Vector2.from(50, 95),
      });

      sim.addAOE(
        new DonutAOE({
          at: Vector2.from(50, 50),
          fromRadius: 350,
          toRadius: 500,
          color: "#19ff15aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(51, 48),
          radius: 275,
          color: "#ffe715aa",
        })
      );

      garuda.cast('Wicked Wheel')
    },
  });

  sim.addStep({
    id: "mistralSongx2",
    name: "Double Mistral Song",
    exp: /*html*/ `
    <p>
      The sisters both will also cast Mistral Song, these target a random non-tank.
      These have to be intercepted by the tanks as the first player hit by these will suffer more damage.
    </p>

    <p>
      To block these consistantly: MT will take the first sister going clock-wise. OT wil take the first sister going counter-clockwise (except N).
    </p>
    `,
    act: () => {
      suparna.rotation = 100;
      chirada.rotation = 18;

      sim.bulkSetPosition({
        drk: Vector2.from(61, 81),
        pld: Vector2.from(19, 52),
      });

      sim.addAOE(
        new DonutAOE({
          at: Vector2.from(50, 50),
          fromRadius: 350,
          toRadius: 500,
          color: "#19ff15aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(51, 48),
          radius: 275,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new LineAOE({
          from: Vector2.from(5, 50),
          to: Vector2.from(120, 80),
          thickness: 200,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new LineAOE({
          from: Vector2.from(50, 95),
          to: Vector2.from(96, 39),
          thickness: 200,
          color: "#ffe715aa",
        })
      );

      garuda.cast('Wicked Wheel')
    },
  });

  sim.addStep({
    id: "featherRain4",
    name: "Feather Rain 4",
    exp: /*html*/ `
    <p>
      Wait for Feather Rain before moving away from 4. Be careful not to step in the rain of the tanks.
      Like with the first Mistral Song, puddles will appear on the tanks position.
      You will have more than enough time to move out of these as they only resolve after Feather Rain hits but will instantly kill you if you don't.
    </p>
    `,
    act: () => {
      suparna.rotation = 0;
      chirada.rotation = 0;
      garuda.rotation = 180;

      sim.addAOE(
        new DonutAOE({
          at: Vector2.from(50, 50),
          fromRadius: 375,
          toRadius: 500,
          color: "#19ff15aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(61, 81),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(19, 52),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(70, 73),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(73, 67),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(67, 73),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(70, 69),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(70, 71),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(72, 67),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.bulkSetPosition({
        drk: Vector2.from(49, 31),
        pld: Vector2.from(52, 27),
        drg: Vector2.from(53, 32),
        mnk: Vector2.from(48, 28),
        whm: Vector2.from(50, 29),
        sch: Vector2.from(49, 33),
        brd: Vector2.from(52, 33),
        smn: Vector2.from(51, 33),
        garuda: Vector2.from(50, 42),
      });

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(61, 81),
          radius: 200,
          color: "#19ff15aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(19, 52),
          radius: 200,
          color: "#19ff15aa",
        })
      );
    },
  });

  sim.addStep({
    id: "adds2",
    name: "Add Spawn 2",
    exp: /*html*/ `
    <p>
      Stack middle after the puddles vanish. Prepare for the second set of adds that spawn. Kill these ones ASAP.
    </p>
    `,
    act: () => {
      suparna.active = false;
      chirada.active = false;
      garuda.rotation = 0;
      satin1.active = true
      satin2.active = true
      satin3.active = true
      satin4.active = true

      sim.bulkSetPosition({
        drk: Vector2.from(49, 46),
        pld: Vector2.from(52, 52),
        drg: Vector2.from(53, 47),
        mnk: Vector2.from(48, 53),
        whm: Vector2.from(50, 54),
        sch: Vector2.from(49, 48),
        brd: Vector2.from(52, 48),
        smn: Vector2.from(51, 48),
        satin1: Vector2.from(30, 29),
        satin2: Vector2.from(34, 62),
        satin3: Vector2.from(83, 29),
        satin4: Vector2.from(65, 83),
      });
    },
  });

  sim.addStep({
    id: "mesohigh",
    name: "Mesohigh Tethers",
    exp: /*html*/ `
    <p>
      Important for everyone:<br>
      You should get your 2 minute cooldowns back up around this time. Save these for Ifrit instead of wasting them on Garuda.
    </p>

    <p>
      The sisters will appear again, east and west this time.
      They will both tether to a random player. Other players can take these over by walking through them.
      Once these tethers resolve they will cause a small but heavy hitting AOE.
      They will cleanse but kill if the tethered player has no Thermal Low stacks.
    </p>

    <p>
      OT with 2 stacks will grab the east tether.
      The caster with 1 stack will grab the west tether.
      Move to the appropriate markers to avoid killing the other players in the middle.
    </p>

    <p>
      Additionally Garuda will cast slipstream on the MT again and eye of the storm to close down the arena.
    </p>
    `,
    act: () => {
      suparna.active = true;
      chirada.active = true;
      garuda.rotation = 160
      chiradaTether.active = true
      suparnaTether.active = true

      sim.bulkSetPosition({
        drk: Vector2.from(49, 36),
        pld: Vector2.from(52, 52),
        drg: Vector2.from(53, 47),
        mnk: Vector2.from(48, 53),
        whm: Vector2.from(50, 54),
        sch: Vector2.from(49, 48),
        brd: Vector2.from(52, 48),
        smn: Vector2.from(51, 48),
        satin1: Vector2.from(48, 53),
        satin2: Vector2.from(50, 54),
        satin3: Vector2.from(49, 48),
        satin4: Vector2.from(52, 48),
        chirada: Vector2.from(95, 50)
      });

      sim.addAOE(
        new DonutAOE({
          at: Vector2.from(50, 50),
          fromRadius: 350,
          toRadius: 500,
          color: "#19ff15aa",
        })
      );

      sim.addAOE(
        new DonutAOE({
          at: Vector2.from(50, 50),
          fromRadius: 350,
          toRadius: 500,
          color: "#19ff15aa",
        })
      );

      sim.addAOE(
        new ArcAOE({
          at: Vector2.from(50, 42),
          radius: 150,
          direction: 270,
          thickness: 45,
          color: "#ffe715aa",
        })
      );

      garuda.cast('Slipstream')
    },
  });

  sim.addStep({
    id: "awaken",
    name: "Fourth Cleanse (Awaken)",
    exp: /*html*/ `
    <p>
      Caster and OT grab their tethers and move to their spots.
      They may have plumes attached which might not get hit by the parties AOEs.
      In this case hit it with some single target attacks.
    </p>
    `,
    act: () => {
      sim.bulkSetPosition({
        pld: Vector2.from(32, 52),
        smn: Vector2.from(70, 48),
        satin1: Vector2.from(48, 53),
        satin2: Vector2.from(50, 54),
        satin3: Vector2.from(49, 48),
        satin4: Vector2.from(65, 48),
      });

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(32, 52),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(70, 48),
          radius: 75,
          color: "#ffe715aa",
        })
      );
    },
  });

  sim.addStep({
    id: "awokenDownburst",
    name: "Downburst",
    exp: /*html*/ `
    <p>
      As the tethers resolve Garuda will use Downburst.
      Mitigate and heal this.
    </p>
    `,
    act: () => {
      satin1.active = false
      satin2.active = false
      satin3.active = false
      satin4.active = false
      chirada.active = false
      suparna.active = false
      chiradaTether.active = false
      suparnaTether.active = false

      sim.addAOE(
        new ArcAOE({
          at: Vector2.from(50, 42),
          radius: 200,
          direction: 260,
          thickness: 67.5,
          color: "#ffe715aa",
        })
      );
    },
  });

  sim.addStep({
    id: "featherRain5",
    name: "Feather Rain 5",
    exp: /*html*/ `
    <p>
      Garuda uses feather rain again.
      Be careful not to accidentally get hit by the rains on the MT/OT/Caster.
    </p>
    `,
    act: () => {
      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(32, 52),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(70, 48),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(49, 36),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(53, 47),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(48, 53),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(50, 54),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(49, 48),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(52, 48),
          radius: 75,
          color: "#ffe715aa",
        })
      );

      sim.bulkSetPosition({
        drk: Vector2.from(49, 16),
        pld: Vector2.from(53, 68),
        drg: Vector2.from(47, 71),
        mnk: Vector2.from(48, 72),
        whm: Vector2.from(51, 71),
        sch: Vector2.from(52, 71),
        brd: Vector2.from(53, 73),
        smn: Vector2.from(53, 69),
        garuda: Vector2.from(50, 26),
      });

      sim.bulkSetPosition({
        drk: Vector2.from(49, 36),
        pld: Vector2.from(52, 52),
        drg: Vector2.from(53, 47),
        mnk: Vector2.from(48, 53),
        whm: Vector2.from(50, 54),
        sch: Vector2.from(49, 48),
        brd: Vector2.from(52, 48),
        smn: Vector2.from(51, 48),
        satin1: Vector2.from(48, 53),
        satin2: Vector2.from(50, 54),
        satin3: Vector2.from(49, 48),
        satin4: Vector2.from(52, 48),
        chirada: Vector2.from(95, 50)
      });
    },
  });

  sim.addStep({
    id: "goodDeath",
    name: "Garuda death! (Hopefully)",
    exp: /*html*/ `
    <p>
      On a good pull this is where Garuda dies.
      In case she does, one healer needs to pick up the dropped pillar of light and everyone needs to stack in the middle and prepare for Ifrits spawn.
    </p>

    <p>
      Wondering if everything went well?
      Check that Garuda was awakened and that 4 players in the party have a stack of Thermal Low (for later).
      If not, reset.
    </p>

    <p>
      We will go over the attacks till enrage anyway.
    </p>
    `,
    act: () => {
      if (garuda) garuda.active = false

      sim.bulkSetPosition({
        drk: Vector2.from(49, 46),
        pld: Vector2.from(52, 52),
        drg: Vector2.from(53, 47),
        mnk: Vector2.from(48, 53),
        whm: Vector2.from(50, 54),
        sch: Vector2.from(49, 48),
        brd: Vector2.from(52, 48),
        smn: Vector2.from(51, 48),
      });
    },
  });

  sim.addStep({
    id: "splipstream3",
    name: "Slipstream 3",
    exp: /*html*/ `
    <p>
      MT dodge slipstream
    </p>
    `,
    act: () => {
      garuda.active = true

      sim.bulkSetPosition({
        drk: Vector2.from(39, 26),
      });

      sim.addAOE(
        new ArcAOE({
          at: Vector2.from(50, 26),
          radius: 150,
          direction: 270,
          thickness: 45,
          color: "#ffe715aa",
        })
      );
    },
  });

  sim.addStep({
    id: "awokenWickedWheel",
    name: "Awoken Wicked Wheel",
    exp: /*html*/ `
    <p>
      Garuda will cast Awoken Wicked Wheel. Dodge out then in!
    </p>
    `,
    act: () => {
      garuda.rotation = 0

      sim.addAOE(
        new CircleAOE({
          at: Vector2.from(50, 26),
          radius: 275,
          color: "#ffe715aa",
        })
      );

      sim.bulkSetPosition({
        drk: Vector2.from(49, 61),
        pld: Vector2.from(52, 57),
        drg: Vector2.from(53, 62),
        mnk: Vector2.from(48, 58),
        whm: Vector2.from(50, 59),
        sch: Vector2.from(49, 63),
        brd: Vector2.from(52, 63),
        smn: Vector2.from(51, 63),
      });

      garuda.cast('Wicked Wheel')
    },
  });

  sim.addStep({
    id: "awokenWickedWheelp2",
    name: "Awoken Wicked Wheel #2",
    exp: /*html*/ `
    <p>
      This can be outranged if <b>necessary</b>!
    </p>
    `,
    act: () => {
      sim.addAOE(
        new DonutAOE({
          at: Vector2.from(50, 26),
          fromRadius: 200,
          toRadius: 450,
          color: "#ffe715aa",
        })
      );

      sim.bulkSetPosition({
        drk: Vector2.from(49, 16),
        pld: Vector2.from(52, 37),
        drg: Vector2.from(53, 32),
        mnk: Vector2.from(48, 38),
        whm: Vector2.from(50, 39),
        sch: Vector2.from(49, 33),
        brd: Vector2.from(52, 33),
        smn: Vector2.from(51, 33),
      });
    },
  });

  sim.addStep({
    id: "awokenDownburst2",
    name: "Awoken Downburst 2",
    exp: /*html*/ `
    <p>
      This must be taken as a party stack to avoid wasting tank mitigations/invuln.
    </p>
    `,
    act: () => {
      garuda.rotation = 180

      sim.addAOE(
        new ArcAOE({
          at: Vector2.from(50, 26),
          radius: 200,
          direction: 270,
          thickness: 67.5,
          color: "#ffe715aa",
        })
      );

      sim.bulkSetPosition({
        pld: Vector2.from(52, 17),
        drg: Vector2.from(53, 12),
        mnk: Vector2.from(48, 18),
        whm: Vector2.from(50, 19),
        sch: Vector2.from(49, 13),
        brd: Vector2.from(52, 13),
        smn: Vector2.from(51, 13),
      });
    },
  });

  sim.addStep({
    id: "slipstream4",
    name: "Slipstream 4",
    exp: /*html*/ `
    <p>
      Sidestep.
    </p>
    `,
    act: () => {
      garuda.rotation = 180

      sim.addAOE(
        new ArcAOE({
          at: Vector2.from(50, 26),
          radius: 150,
          direction: 270,
          thickness: 45,
          color: "#ffe715aa",
        })
      );

      sim.bulkSetPosition({
        drk: Vector2.from(39, 26),
        pld: Vector2.from(52, 37),
        drg: Vector2.from(53, 32),
        mnk: Vector2.from(48, 38),
        whm: Vector2.from(50, 39),
        sch: Vector2.from(49, 33),
        brd: Vector2.from(52, 33),
        smn: Vector2.from(51, 33),
      });

      garuda.cast('Slipstream')
    },
  });

  sim.addStep({
    id: "enrage",
    name: "Enrage",
    exp: /*html*/ `
    <p>
      Pumps as much damage as you can in your final moments. If Garuda doesn't die its over and you start back at the beginning!
    </p>
    `,
    act: () => {
      garuda.position = Vector2.from(50, 50)
      garuda.rotation = 0

      sim.bulkSetProperties([
        'drk',
        'pld',
        'drg',
        'mnk',
        'whm',
        'sch',
        'brd',
        'smn',
      ], {active: false})
    },
  });

  sim.changeStep("int");
}
