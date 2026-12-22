window.allLevels = [
    [
        "stereo_madness", // internal level name
	    "Stereo Madness", // proper level name
	    "level_1",        // level id in assets/levels
	    ["RobTop", "Forever Bound"]   // person who made the level, person who made the song
    ],
    [
        "back_on_track",
	    "Back On Track",
	    "level_2",
	    ["RobTop", "DJVI" ]
    ],
    [
        "polargeist",
	    "Polargeist",
	    "level_3",
	    ["RobTop", "Step"]
    ],
    [
        "dry_out",
	    "Dry Out",
	    "level_4",
	    ["RobTop", "DJVI" ]
    ],
    [
        "base_after_base",
	    "Base After Base",
	    "level_5",
	    ["RobTop", "DJVI"]
    ],
    [
        "cant_let_go",
	    "Cant Let Go",
	    "level_6",
	    ["RobTop", "DJVI"] 
    ],
    [
        "jumper",
	    "Jumper",
	    "level_7",
	    ["RobTop", "Waterflame"]
    ],
    [
        "time_machine",
	    "Time Machine",
	    "level_8",
	    ["RobTop", "Waterflame"]
    ],
    [
        "cycles",
	    "Cycles",
	    "level_9",
	    ["RobTop", "DJVI"]
    ],
    [
        "xstep",
	    "xStep",
	    "level_10",
	    ["RobTop", "DJVI"] 
    ],
    [
        "clutterfunk",
	    "Clutterfunk",
	    "level_11",
	    ["RobTop", "Waterflame"] 
    ],
    [
        "theory_of_everything",
	    "Theory Of Everything",
	    "level_12",
	    ["RobTop", "DJ-Nate"] 
    ],
    [
        "electroman_adventures",
	    "Electromanadv",
	    "level_13",
	    ["RobTop", "Waterflame"]
    ],
    [
        "clubstep",
	    "Clubstep",
	    "level_14",
	    ["RobTop", "DJ-Nate"] 
    ],
    [
        "electrodynamix",
	    "Electrodynamix",
	    "level_15",
	    ["RobTop", "DJ-Nate"] 
    ],
    [
        "hexagon_force",
	    "Hexagon Force",
	    "level_16",
	    ["RobTop", "Waterflame"] 
    ],
    [
        "blast_processing",
	    "Blast Processing",
	    "level_17",
	    ["RobTop", "Waterflame"] 
    ],
    [
        "theory_of_everything_2",
	    "Theory Of Everything 2",
	    "level_18",
	    ["RobTop", "DJ-Nate"] 
    ],
    [
        "geometrical_dominator",
	    "Geometrical Dominator",
	    "level_19",
	    ["RobTop", "Waterflame"] 
    ],
    [
        "deadlocked",
	    "Deadlocked",
	    "level_20",
	    ["RobTop", "F-777"] 
    ],
    [
        "fingerdash",
	    "Fingerdash",
	    "level_21",
	    ["RobTop", "MDK"]
    ],
    [
        "dash",
	    "Dash",
	    "level_22",
	    ["RobTop", "MDK"]
    ],
]
const songMetadata = (key, title, fileName, artist) => [
    key,
    title,
    null,
    [null, artist],
    fileName,
    false
];

window.allLevels[22] = songMetadata("explorers", "Explorers", "Explorers", "Hinkik");
window.allLevels[23] = songMetadata("the_seven_seas", "The Seven Seas", "The7Seas", "F-777");
window.allLevels[24] = songMetadata("viking_arena", "Viking Arena", "VikingArena", "Waterflame");
window.allLevels[25] = songMetadata("airborne_robots", "Airborne Robots", "AirborneRobots", "F-777");
window.allLevels[26] = [
    "the_challenge",
    "Secret",
    "level_67",
    ["RobTop", "RobTop"],
    "DJRubRub",
    false
];
window.allLevels[27] = songMetadata("payload", "Payload", "Payload", "Dex Arson");
window.allLevels[28] = songMetadata("beast_mode", "Beast Mode", "BeastMode", "Dex Arson");
window.allLevels[29] = songMetadata("machina", "Machina", "Machina", "Dex Arson");
window.allLevels[30] = songMetadata("years", "Years", "Years", "Dex Arson");
window.allLevels[31] = songMetadata("frontlines", "Frontlines", "ElectroFrontlines", "Dex Arson");
window.allLevels[32] = songMetadata("space_pirates", "Space Pirates", "SpacePirates", "Waterflame");
window.allLevels[33] = songMetadata("striker", "Striker", "Striker", "Waterflame");
window.allLevels[34] = songMetadata("embers", "Embers", "Embers", "Dex Arson");
window.allLevels[35] = songMetadata("round_1", "Round 1", "Round1", "Dex Arson");
window.allLevels[36] = songMetadata("monster_dance_off", "Monster Dance Off", "MonsterDanceOff", "F-777");
window.allLevels[37] = songMetadata("press_start", "Press Start", "PressStart", "MDK");
window.allLevels[38] = songMetadata("nock_em", "Nock Em", "NockEm", "Bossfight");
window.allLevels[39] = songMetadata("power_trip", "Power Trip", "PowerTrip", "Boom Kitty");
