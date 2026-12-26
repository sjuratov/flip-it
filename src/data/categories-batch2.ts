import type { Difficulty } from '../types';

const phrases = (list: string): string[] => list.trim().split(/\s*\|\s*/);

export const geographyPhrases = {
  family: phrases(`
    Eiffel Tower | Grand Canyon | Great Wall of China | Sahara Desert | Mount Everest | Niagara Falls | Amazon Rainforest | Great Barrier Reef | Statue of Liberty | Antarctica |
    North Pole | South Pole | Pacific Ocean | Atlantic Ocean | Indian Ocean | Rocky Mountains | Golden Gate Bridge | Taj Mahal | Bermuda Triangle | Mount Fuji |
    Nile River | Amazon River | Swiss Alps | Hawaiian Islands | Mount Rushmore | Stonehenge | Great Lakes | Rio de Janeiro | Sydney Opera House | Big Ben |
    Leaning Tower of Pisa | Roman Colosseum | Hollywood Sign | Times Square | Buckingham Palace | Iceland | Madagascar | New Zealand | Death Valley | Yellowstone National Park |
    London | Paris | Rome | Athens | Madrid | Berlin | Amsterdam | Venice | Dublin | Barcelona |
    Tokyo | Beijing | Hong Kong | Singapore | Seoul | Bangkok | Dubai | Cairo | Jerusalem | Istanbul |
    New York City | Los Angeles | San Francisco | Las Vegas | Washington, D.C. | Miami | Toronto | Vancouver | Mexico City | Buenos Aires |
    Canada | United States | Mexico | Brazil | Argentina | Egypt | South Africa | Kenya | Australia | India |
    China | Japan | Thailand | Greece | Italy | Spain | France | United Kingdom | Germany | Switzerland |
    The Outback | Central Park | Walt Disney World | Mount Kilimanjaro | Easter Island | Mediterranean Sea | Caribbean Sea | The Bahamas | Great Pyramid of Giza | Loch Ness
  `),
  'brain-burn': phrases(`
    Machu Picchu | Victoria Falls | Dead Sea | Panama Canal | Galápagos Islands | Angel Falls | Cape of Good Hope | Tokyo Tower | Red Sea | Black Forest |
    Mariana Trench | Serengeti | Gobi Desert | Mississippi River | Hoover Dam | White Cliffs of Dover | Acropolis of Athens | Pompeii | Silicon Valley | Wall Street |
    Alcatraz Island | Lake Victoria | Suez Canal | Mount Olympus | Mojave Desert | Old Faithful | Yosemite Valley | Andes Mountains | Atlas Mountains | Cliffs of Moher |
    Persian Gulf | Bering Strait | English Channel | Bay of Bengal | Krakatoa | Mount Vesuvius | Great Salt Lake | Matterhorn | Table Mountain | Congo River |
    Yangtze River | Danube River | Ganges River | Lake Baikal | Florida Everglades | Arabian Peninsula | Iberian Peninsula | Hudson Bay | Arctic Circle | Prime Meridian |
    Dublin Castle | Brandenburg Gate | Champs-Élysées | Arc de Triomphe | Tower of London | Palace of Versailles | St. Peter's Basilica | Trevi Fountain | Sistine Chapel | Vatican City |
    Prague | Budapest | Vienna | Lisbon | Copenhagen | Reykjavik | Helsinki | Stockholm | Warsaw | Bucharest |
    Nairobi | Marrakesh | Cape Town | Addis Ababa | Kathmandu | Kuala Lumpur | Jakarta | Manila | Hanoi | Mumbai |
    Bogotá | Lima | Santiago de Chile | Montevideo | Havana | Kingston | New Orleans | Quebec City | Ottawa | Honolulu |
    Patagonia | Appalachian Mountains | Ural Mountains | Himalayan Mountains | Scottish Highlands | The Falkland Islands | Strait of Gibraltar | Sea of Japan | Lake Titicaca | Greenland
  `),
  genius: phrases(`
    Ross Ice Shelf | Sahel | Svalbard | Aleutian Islands | Faroe Islands | Canary Islands | Azores | Balearic Islands | Socotra | Andaman Islands |
    Kamchatka Peninsula | Yucatán Peninsula | Baja California Peninsula | Crimean Peninsula | Labrador Peninsula | Cape Horn | Gulf of Bothnia | Gulf of Aden | Gulf of Carpentaria | Bass Strait |
    Torres Strait | Cook Strait | Strait of Malacca | Bosporus | Dardanelles | Drake Passage | Northwest Passage | Mozambique Channel | Weddell Sea | Baffin Bay |
    Kalahari Desert | Namib Desert | Atacama Desert | Rub' al Khali | Taklamakan Desert | Danakil Depression | Salar de Uyuni | White Sands National Park | Badain Jaran Desert | Skeleton Coast |
    Mount Aconcagua | Mount Elbrus | Puncak Jaya | Vinson Massif | Mount Roraima | Mauna Kea | Mount Etna | Eyjafjallajökull | Cotopaxi | Popocatépetl |
    Lake Tanganyika | Lake Malawi | Lake Maracaibo | Lake Chad | Aral Sea | Lake Ladoga | Okavango Delta | Mekong Delta | Sundarbans | Saskatchewan River |
    Volga River | Dnieper River | Zambezi River | Orinoco River | Irrawaddy River | Tagus River | River Po | Rhine Gorge | Brahmaputra River | Río de la Plata |
    Angkor Wat | Borobudur | Abu Simbel | Göbekli Tepe | Hạ Long Bay | Petra | Wadi Rum | Lalibela Rock-Hewn Churches | Neuschwanstein Castle | Potala Palace |
    Baku | Tbilisi | Yerevan | Bishkek | Dushanbe | Ulaanbaatar | Thimphu | Windhoek | Lilongwe | Paramaribo |
    Lençóis Maranhenses | Torres del Paine | Plitvice Lakes | Zhangjiajie National Forest Park | Fiordland National Park | Tongariro National Park | Iguazú Falls | Kruger National Park | Chobe National Park | The Dolomites
  `),
} satisfies Record<Difficulty, string[]>;

export const videoGamePhrases = {
  family: phrases(`
    Minecraft | Mario Kart 8 Deluxe | Fortnite | Pac-Man | Game Over | Super Mario Bros. | The Legend of Zelda: Breath of the Wild | Pokémon GO | Sonic the Hedgehog | Tetris |
    Roblox | Among Us | Donkey Kong | Final Boss | Power-Up | Extra Life | High Score | Luigi | Princess Peach | Bowser |
    Creeper | Ender Dragon | Pikachu | Charmander | Kirby | Yoshi | Master Sword | Warp Zone | Treasure Chest | Health Bar |
    Rocket League | Animal Crossing: New Horizons | Super Smash Bros. Ultimate | Splatoon 3 | Wii Sports | Just Dance 2024 | Guitar Hero Live | Space Invaders | Frogger | Pong |
    Street Fighter II | Mortal Kombat 11 | Crash Bandicoot | Spyro the Dragon | Mega Man | Checkpoint | Level Up | Loading Screen | Start Menu | Joystick |
    Multiplayer Mode | Split Screen | Wario | Princess Zelda | Poké Ball | Red Shell | Banana Peel | Mushroom Kingdom | Rainbow Road | Crafting Table |
    Diamond Pickaxe | Gold Coin | Secret Level | Cheat Code | Battle Royale | Victory Royale | Lara Croft | Angry Birds | Candy Crush Saga | Plants vs. Zombies |
    Cut the Rope | Temple Run | Fruit Ninja | Flappy Bird | Fall Guys | Subway Surfers | Pokémon Snap | Wii Remote | PlayStation 5 | Xbox Series X |
    Nintendo Switch | Game Boy | Game Controller | Tutorial Level | Leaderboard | Character Select | Mini-Map | Save Point | Screen Name | Player Two |
    Super Mario Maker 2 | Luigi's Mansion 3 | Super Mario Odyssey | Sonic Mania | LittleBigPlanet | Astro Bot | LEGO Star Wars: The Skywalker Saga | Nintendo DS | Arcade Cabinet | Creative Mode
  `),
  'brain-burn': phrases(`
    Galaga | Asteroids | Metroid Prime | Samus Aran | Loot Drop | Respawn Point | Side Quest | Speedrun | Combo Breaker | Pixel Art |
    Waluigi | Triforce | Gym Leader | Evolution Stone | Nether Portal | Hyrule | Toadette | Stardew Valley | Overwatch 2 | Bulbasaur |
    Animal Crossing: New Leaf | Mario Kart: Double Dash!! | The Legend of Zelda: Tears of the Kingdom | Super Mario Galaxy | Pokémon Red Version | Sonic Adventure 2 | Kirby and the Forgotten Land | Paper Mario: The Thousand-Year Door | Super Mario Bros. Wonder | Mario Party Superstars |
    Terraria | Hollow Knight | Cuphead | Celeste | Undertale | Risk of Rain 2 | Slay the Spire | Dead Cells | Balatro | Vampire Survivors |
    Portal 2 | Half-Life 2 | The Sims 4 | SimCity 2000 | The Elder Scrolls V: Skyrim | Fallout: New Vegas | Halo: Combat Evolved | Destiny 2 | Mass Effect 2 | Grand Theft Auto V |
    Uncharted 4: A Thief's End | Horizon Zero Dawn | God of War Ragnarök | Red Dead Redemption 2 | Marvel's Spider-Man 2 | Batman: Arkham City | Ghost of Tsushima | Tekken 8 | Resident Evil 4 | Silent Hill 2 |
    Steam Deck | Nintendo 64 | Sega Genesis | Sega Dreamcast | Game Boy Advance | Wii U | PlayStation Portable | Dance Dance Revolution | Rumble Pak | Memory Card |
    Procedural Generation | Quick-Time Event | Turn-Based Combat | New Game Plus | Save Scumming | Fog of War | Hitbox | Critical Hit | Skill Tree | Combo Meter |
    Chocobo | GLaDOS | Master Chief | Cloud Strife | Raiden | Scorpion from Mortal Kombat | Princess Daisy | Bowser Jr. | Tom Nook | Isabelle from Animal Crossing |
    Sekiro: Shadows Die Twice | Dark Souls III | Elden Ring | Civilization VI | Age of Empires II | RollerCoaster Tycoon 2 | Tony Hawk's Pro Skater 2 | League of Legends | Valorant | Apex Legends
  `),
  genius: phrases(`
    The Legend of Zelda: Link's Awakening | The Legend of Zelda: Majora's Mask | The Legend of Zelda: The Wind Waker | Super Mario Sunshine | Super Mario RPG: Legend of the Seven Stars | F-Zero GX | Star Fox 64 | Wave Race 64 | Pilotwings Resort | WarioWare: Smooth Moves |
    Chrono Trigger | EarthBound | Xenogears | Suikoden II | Vagrant Story | Final Fantasy VI | Final Fantasy Tactics | Secret of Mana | Dragon Quest XI | Golden Sun: The Lost Age |
    Castlevania: Symphony of the Night | Super Metroid | Metroid Fusion | Metroid: Zero Mission | Mega Man X | Viewtiful Joe | Okami | God Hand | Ico | Shadow of the Colossus |
    Rez Infinite | Lumines | Ikaruga | Radiant Silvergun | Gradius III | R-Type Final | Panzer Dragoon Saga | Nights into Dreams | Jet Set Radio Future | Space Channel 5 |
    The Secret of Monkey Island | Grim Fandango | Day of the Tentacle | Full Throttle Remastered | Broken Sword: The Shadow of the Templars | Gabriel Knight: Sins of the Fathers | The Longest Journey | Myst | Riven | Kentucky Route Zero |
    Return of the Obra Dinn | Outer Wilds | The Witness | Baba Is You | Tunic | Fez | Braid | Cocoon | The Talos Principle | Chants of Sennaar |
    Disco Elysium | Planescape: Torment | Baldur's Gate II: Shadows of Amn | Arcanum: Of Steamworks and Magick Obscura | Pillars of Eternity | Divinity: Original Sin II | Neverwinter Nights | Dwarf Fortress | Caves of Qud | Tactics Ogre: Let Us Cling Together |
    System Shock 2 | Deus Ex | Thief: The Dark Project | Dishonored 2 | BioShock Infinite | Prey (2017) | S.T.A.L.K.E.R.: Shadow of Chernobyl | XCOM: Enemy Unknown | Homeworld | Command & Conquer: Red Alert 2 |
    Konami Code | Wavedashing | Rollback Netcode | Tool-Assisted Speedrun | I-Frames | Animation Cancel | Frame Data | Sequence Break | Perfect Parry | Rocket Jump |
    Shovel Knight: Treasure Trove | Spelunky 2 | The Binding of Isaac: Rebirth | Noita | Into the Breach | FTL: Faster Than Light | Papers, Please | A Short Hike | What Remains of Edith Finch | Inscryption
  `),
} satisfies Record<Difficulty, string[]>;

export const booksStoriesPhrases = {
  family: phrases(`
    Cinderella | Harry Potter and the Chamber of Secrets | Sherlock Holmes | Peter Pan | Little Red Riding Hood | Snow White and the Seven Dwarfs | Sleeping Beauty | Pinocchio | Alice's Adventures in Wonderland | The Wonderful Wizard of Oz |
    Robin Hood | King Arthur | Treasure Island | The Adventures of Tom Sawyer | Adventures of Huckleberry Finn | Moby-Dick | Romeo and Juliet | Robinson Crusoe | The Three Musketeers | Rapunzel |
    Jack and the Beanstalk | Hansel and Gretel | Goldilocks and the Three Bears | The Three Little Pigs | The Ugly Duckling | Beauty and the Beast | Rumpelstiltskin | The House at Pooh Corner | Winnie-the-Pooh | Charlotte's Web |
    James and the Giant Peach | George's Marvellous Medicine | The BFG | The Twits | The Cat in the Hat | Green Eggs and Ham | Where the Wild Things Are | Curious George | Goodnight Moon | The Very Hungry Caterpillar |
    Diary of a Wimpy Kid | Captain Underpants | Magic Tree House | The Lightning Thief | The Lion, the Witch and the Wardrobe | The Hobbit | Hermione Granger | Ron Weasley | Hogwarts | Gandalf |
    Dracula | Frankenstein | A Christmas Carol | Oliver Twist | The Secret Garden | Heidi | Anne of Green Gables | Little Women | The Giving Tree | Clifford the Big Red Dog |
    A Bear Called Paddington | Madeline | Stuart Little | The Velveteen Rabbit | Frog and Toad Are Friends | Amelia Bedelia | Junie B. Jones | Nancy Drew | The Hardy Boys | Dog Man |
    Goosebumps | A Wrinkle in Time | Pippi Longstocking | Glass Slipper | Poison Apple | Magic Carpet | Fairy Godmother | Once Upon a Time | Happily Ever After | Enchanted Forest |
    The Boy Who Cried Wolf | The Tortoise and the Hare | The Ant and the Grasshopper | The Gingerbread Man | The Pied Piper of Hamelin | Thumbelina | The Princess and the Pea | The Emperor's New Clothes | The Sword in the Stone | The Nutcracker and the Mouse King |
    The Little Prince | Oh, the Places You'll Go! | The Lorax | The Snowy Day | The Rainbow Fish | Corduroy | The Pigeon Finds a Hot Dog! | Brown Bear, Brown Bear, What Do You See? | If You Give a Mouse a Cookie | Chicka Chicka Boom Boom
  `),
  'brain-burn': phrases(`
    Harry Potter and the Prisoner of Azkaban | Albus Dumbledore | Lord Voldemort | The Fellowship of the Ring | The Two Towers | The Return of the King | Frodo Baggins | Smaug | Bilbo Baggins | The One Ring |
    Strange Case of Dr Jekyll and Mr Hyde | The Phantom of the Opera | The Phantom Tollbooth | Encyclopedia Brown | Geronimo Stilton | Dork Diaries | Big Nate | From the Mixed-Up Files of Mrs. Basil E. Frankweiler | The Tale of Despereaux | Because of Winn-Dixie |
    The Watsons Go to Birmingham—1963 | Holes | Wonder | A Series of Unfortunate Events: The Bad Beginning | The Giver | Bridge to Terabithia | Number the Stars | The Book Thief | Hatchet | The Westing Game |
    The Borrowers | Mrs. Frisby and the Rats of NIMH | The Wind in the Willows | The Railway Children | The Mouse and the Motorcycle | Tuck Everlasting | The Hundred Dresses | The Miraculous Journey of Edward Tulane | Island of the Blue Dolphins | Dragon Rider |
    The Mysterious Benedict Society | The Invention of Hugo Cabret | The Graveyard Book | A Monster Calls | The Neverending Story | The Golden Compass | The Subtle Knife | The Amber Spyglass | Prince Caspian | The Voyage of the Dawn Treader |
    The Sea of Monsters | The Titan's Curse | Artemis Fowl | The City of Ember | Inkheart | Redwall | The Penderwicks | The Wild Robot | Flora & Ulysses | The One and Only Ivan |
    The House on Mango Street | Are You There God? It's Me, Margaret | The Chocolate War | The Outsiders | Roll of Thunder, Hear My Cry | Esperanza Rising | Brown Girl Dreaming | The Crossover | Out of My Mind | A Long Walk to Water |
    Pride and Prejudice | Sense and Sensibility | Jane Eyre | Wuthering Heights | Great Expectations | A Tale of Two Cities | The Great Gatsby | Of Mice and Men | To Kill a Mockingbird | The Old Man and the Sea |
    Animal Farm | Fahrenheit 451 | Brave New World | Lord of the Flies | The Catcher in the Rye | The Grapes of Wrath | The Color Purple | The Time Machine | Around the World in Eighty Days | Twenty Thousand Leagues Under the Sea |
    Don Quixote | Journey to the West | The Odyssey | The Iliad | Pandora's Box | Icarus and Daedalus | The Fisherman and His Wife | The Snow Queen | The Twelve Dancing Princesses | The Bremen Town Musicians
  `),
  genius: phrases(`
    The Hound of the Baskervilles | A Study in Scarlet | The Adventure of the Speckled Band | The Adventure of the Blue Carbuncle | The Murder of Roger Ackroyd | The Moonstone | The Woman in White | Gaudy Night | The Nine Tailors | The Name of the Rose |
    Orlando: A Biography | Mrs Dalloway | To the Lighthouse | A Room of One's Own | Middlemarch | Northanger Abbey | Persuasion | The Tenant of Wildfell Hall | Villette | The Mill on the Floss |
    Bleak House | Our Mutual Friend | Silas Marner | Vanity Fair | The Mayor of Casterbridge | Tess of the d'Urbervilles | Jude the Obscure | The Turn of the Screw | The Portrait of a Lady | The Age of Innocence |
    Ulysses by James Joyce | Dubliners | Finnegans Wake | The Sound and the Fury | As I Lay Dying | Absalom, Absalom! | Invisible Man by Ralph Ellison | Their Eyes Were Watching God | Song of Solomon | Go Tell It on the Mountain |
    The Left Hand of Darkness | The Dispossessed | The Lathe of Heaven | The Book of the New Sun | A Canticle for Leibowitz | The Stars My Destination | The Demolished Man | The Three-Body Problem | The Fifth Season | Kindred |
    The Silmarillion | The Children of Húrin | The Tombs of Atuan | The Farthest Shore | The Last Unicorn | The Once and Future King | Titus Groan | The King of Elfland's Daughter | Jonathan Strange & Mr Norrell | Piranesi |
    The Master and Margarita | One Hundred Years of Solitude | Love in the Time of Cholera | The House of the Spirits | Ficciones | The Aleph | Hopscotch by Julio Cortázar | Pedro Páramo | The Savage Detectives | The Invention of Morel |
    Things Fall Apart | A Grain of Wheat | The Famished Road | Season of Migration to the North | Palace Walk | The Palm-Wine Drinkard | So Long a Letter | Woman at Point Zero | Half of a Yellow Sun | The God of Small Things |
    The Tale of Genji | The Pillow Book | The Box Man by Kōbō Abe | Snow Country | The Makioka Sisters | The Memory Police | The Vegetarian | Dream of the Red Chamber | The Peony Pavilion | The Conference of the Birds |
    The Decameron | The Canterbury Tales | Sir Gawain and the Green Knight | The Song of Roland | The Epic of Gilgamesh | The Mahabharata | The Ramayana | The Popol Vuh | The Kalevala | The Mabinogion
  `),
} satisfies Record<Difficulty, string[]>;

export const superheroesCartoonsPhrases = {
  family: phrases(`
    Batman | Mickey Mouse | Wonder Woman | Superman | Spider-Man | Iron Man | Captain America | Thor | Hulk | Black Panther |
    Aquaman | The Flash | Green Lantern | Logan from the X-Men | Deadpool | Black Widow | Hawkeye | Doctor Strange | Ant-Man | Captain Marvel |
    Bugs Bunny | Daffy Duck | Scooby Snacks | Shaggy Rogers | Fred Flintstone | George Jetson | Popeye | Pink Panther | Garfield | Snoopy |
    Charlie Brown | Donald Duck | Goofy | Pluto the Pup | Minnie Mouse | Buzz Lightyear | Sheriff Woody | Elsa | Simba | Dory |
    Princess Fiona | Lightning McQueen | Mater | Stitch | Olaf | Tinker Bell | Dumbo | Bambi | Timon and Pumbaa | Jiminy Cricket |
    Peppa Pig | PAW Patrol | George Pig | Bingo Heeler | Blue's Clues | Chase from PAW Patrol | Marshall from PAW Patrol | Dora's Backpack | Boots the Monkey | Swiper the Fox |
    Optimus Prime | Bumblebee from Transformers | Thanos | The Joker | Lex Luthor | Catwoman | Harley Quinn | Poison Ivy | Loki | Magneto |
    Robin the Boy Wonder | Batgirl | Supergirl | Groot | Rocket Raccoon | Star-Lord | Gamora | Scarlet Witch | Kryptonite | Batcave |
    Batmobile | Invisible Jet | Infinity Gauntlet | Captain America's Shield | Wakanda | Gotham City | X-Men | Justice League | Fantastic Four | Teen Titans |
    Powerpuff Girls | Blossom, Bubbles and Buttercup | Dexter's Laboratory | Johnny Bravo | Courage the Cowardly Dog | Adventure Time | Phineas and Ferb | Kim Possible | Patrick Star | Squidward Tentacles
  `),
  'brain-burn': phrases(`
    Nick Fury | War Machine | Bucky Barnes | Vibranium | Mind Stone | Mjolnir | Asgard | Doctor Doom | Silver Surfer | Galactus |
    Reed Richards | Sue Storm | Johnny Storm | The Thing | Shuri | Killmonger | Moon Knight | She-Hulk | Ms. Marvel | Squirrel Girl |
    Miles Morales | Spider-Gwen | Spider-Ham | Green Goblin | Doctor Octopus | Mysterio | Kingpin | Venom | Carnage | J. Jonah Jameson |
    Nightwing | Red Hood | Alfred Pennyworth | Commissioner Gordon | The Riddler | Mr. Freeze | Two-Face | Bane | The Penguin from Gotham | Scarecrow of Gotham |
    Cyborg | Beast Boy | Raven from Teen Titans | Starfire | Deathstroke | Black Canary | Green Arrow | John Constantine | Zatanna | Martian Manhunter |
    Professor X | Storm of the X-Men | Iceman of the X-Men | Jean Grey | Rogue of the X-Men | Gambit | Nightcrawler | Mystique | Colossus | Jubilee |
    Wile E. Coyote and Road Runner | Porky Pig | Foghorn Leghorn | Marvin the Martian | Yosemite Sam | Tweety Bird | Sylvester the Cat | Elmer Fudd | Pepé Le Pew | Michigan J. Frog |
    Samurai Jack | Regular Show | Gravity Falls | Aang the Last Airbender | Katara | Toph Beifong | Prince Zuko | Uncle Iroh | Appa the Sky Bison | Cabbage Merchant |
    Finn the Human | Jake the Dog | Princess Bubblegum | Marceline the Vampire Queen | Ice King | Mordecai and Rigby | Dipper and Mabel Pines | Grunkle Stan | Bill Cipher | Perry the Platypus |
    Helga Pataki | Tommy Pickles | Angelica Pickles | Arnold Shortman | Rocko's Modern Life | The Angry Beavers | Doug Funnie | Recess | The Magic School Bus | The Tick
  `),
  genius: phrases(`
    Beta Ray Bill | Adam Warlock | Nova Corps | Cosmo the Spacedog | Lockjaw of the Inhumans | Black Bolt | Karnak | The Watcher Uatu | Ego the Living Planet | Annihilus |
    Dormammu | Baron Mordo | Clea | Agatha Harkness | Brother Voodoo | Wiccan and Hulkling | America Chavez | Monica Rambeau | Blue Marvel | Nextwave |
    Kraven the Hunter | Hammerhead from Marvel Comics | Silver Sable | Hobgoblin | Chameleon from Marvel Comics | The Jackal from Marvel Comics | Prowler from Marvel Comics | Ben Reilly | Miguel O'Hara | Madame Web |
    Kitty Pryde | Illyana Rasputin | Dani Moonstar | Sunspot | Cannonball of the New Mutants | Warlock of the New Mutants | Mister Sinister | Omega Red | Nimrod the Sentinel | Shadow King |
    Mister Miracle | Big Barda | Granny Goodness | Highfather | Orion of the New Gods | Metron's Mobius Chair | Darkseid | Anti-Life Equation | Mother Box | Boom Tube |
    Booster Gold | Ted Kord | Jaime Reyes | The Question from DC Comics | Elongated Man | Plastic Man | Animal Man | Ambush Bug | Matter-Eater Lad | Doctor Fate |
    Bat-Mite | Ace the Bat-Hound | Cassandra Cain | Stephanie Brown | Kate Kane | Renee Montoya | Ra's al Ghul | Lady Shiva | The Court of Owls | The Ventriloquist and Scarface |
    Duck Dodgers | Gossamer from Looney Tunes | Pete Puma | Hubie and Bertie | Ralph Wolf and Sam Sheepdog | Snagglepuss | Huckleberry Hound | Quick Draw McGraw | Magilla Gorilla | Secret Squirrel |
    Freakazoid! | The Critic | The Oblongs | Home Movies | Dr. Katz, Professional Therapist | Mission Hill | The Brak Show | Space Ghost Coast to Coast | Harvey Birdman, Attorney at Law | Sealab 2021 |
    The Mysterious Cities of Gold | The Pirates of Dark Water | Mighty Max | ReBoot | The Real Adventures of Jonny Quest | The Adventures of the Galaxy Rangers | Cybersix | Oban Star-Racers | Code Lyoko | The Secret of Kells
  `),
} satisfies Record<Difficulty, string[]>;

export const scienceNaturePhrases = {
  family: phrases(`
    Volcano | Solar System | DNA | Earthquake | Black Hole | Milky Way Galaxy | Gravity | Fossil | Dinosaur Bones | Ice Age |
    Food Chain | Water Cycle | Carbon Dioxide | Oxygen | Hydrogen | Chemical Reaction | Periodic Table | Atom | Molecule | Microscope |
    Telescope | Constellation | Shooting Star | Meteor Shower | Solar Eclipse | Lunar Eclipse | Full Moon | Northern Lights | Rainbow | Lightning Bolt |
    Thunder | Tornado | Hurricane | Tsunami | Avalanche | Blizzard | Quicksand | Magma | Crystal | Geyser |
    Hot Spring | Saturn's Rings | Mars Rover | Space Station | Asteroid Belt | Comet Tail | Speed of Light | Echo | X-Ray | Static Electricity |
    Circuit Board | Battery | Solar Panel | Wind Turbine | Climate Change | Habitat | Migration | Hibernation | Camouflage | Pollination |
    Bacteria | Virus | Vaccine | Red Blood Cell | Heartbeat | Brain Waves | Taste Buds | Lungs | Rib Cage | Spinal Cord |
    Photosynthesis | Seedling | Pollen | Tree Rings | Flower Petal | Moss | Mushroom Spores | Seaweed | Coral Reef | Sand Dune |
    Ocean Tide | Glacier | Iceberg | Snowflake | Dewdrop | Fog Bank | Hailstone | Fingerprints | Boiling Point | Eardrum |
    Friction | Air Pressure | Reflected Light | Magnifying Glass | Magnetic Field | Compass Needle | Solid, Liquid and Gas | Evaporation | Condensation | Earth's Atmosphere
  `),
  'brain-burn': phrases(`
    Tectonic Plates | Continental Drift | Pangaea | Amber | Geode | Stalactite | Stalagmite | Jupiter's Great Red Spot | Supernova | Neutron Star |
    Light-Year | Sound Wave | Sonar | Radar | Ultraviolet Light | Infrared Radiation | Greenhouse Effect | Ozone Layer | Biodiversity | Ecosystem |
    Metamorphosis | Germination | Chlorophyll | Predator and Prey | Symbiosis | Antibody | Cell Division | Evolution | Natural Selection | Fossil Record |
    Kelp Forest | Ocean Current | Watershed | Estuary | Permafrost | Carbon Cycle | Nitrogen Cycle | Acid Rain | Eutrophication | Rain Shadow |
    Trade Winds | Jet Stream | Cumulonimbus Cloud | Weather Front | Barometric Pressure | Relative Humidity | Heat Index | Wind Chill | El Niño | Eye of the Storm |
    Sedimentary Rock | Igneous Rock | Metamorphic Rock | Mohs Hardness Scale | Richter Scale | Volcanic Ash | Lava Tube | Fault Line | Subduction Zone | Mid-Ocean Ridge |
    The Doppler Effect | Electromagnetic Spectrum | Refraction | Polarized Light | Optical Fiber | Prism | Superconductivity | Terminal Velocity | Centripetal Force | Inertia |
    Density | Buoyancy | Surface Tension | Viscosity | Thermal Conduction | Convection Current | Latent Heat | Absolute Zero | Sublimation | Diffusion |
    Mitochondria | Cell Membrane | Nucleus of a Cell | Ribosome | Stem Cell | Chromosome | Recessive Trait | Double Helix | Immune Response | Circadian Rhythm |
    Transit of Venus | Kuiper Belt | Oort Cloud | Cosmic Dust | Dwarf Planet | Habitable Zone | Escape Velocity | Geostationary Orbit | Hubble Space Telescope | James Webb Space Telescope
  `),
  genius: phrases(`
    Cosmic Microwave Background | Cosmic Inflation | Dark Matter Halo | Galaxy Rotation Curve | Gravitational Lensing | Gravitational Wave | Event Horizon | Hawking Radiation | Schwarzschild Radius | Accretion Disk |
    White Dwarf | Chandrasekhar Limit | Type Ia Supernova | Pulsar Timing Array | Magnetar | Hertzsprung–Russell Diagram | Main Sequence Turnoff | Cepheid Variable | Redshift | Barycenter |
    Roche Limit | Lagrange Point | Hill Sphere | Orbital Resonance | Axial Precession | Tidal Locking | Gravity Assist | Hohmann Transfer Orbit | Synodic Period | Sidereal Day |
    Heisenberg Uncertainty Principle | Wave-Particle Duality | Quantum Tunneling | Quantum Entanglement | Double-Slit Experiment | Photoelectric Effect | Planck Constant | Casimir Effect | Bose–Einstein Condensate | Pauli Exclusion Principle |
    Maxwell's Equations | Faraday Cage | Eddy Current | Hall Effect | Piezoelectric Effect | Curie Temperature | Bragg Diffraction | Cherenkov Radiation | Raman Scattering | Rayleigh Scattering |
    Bernoulli's Principle | Reynolds Number | Laminar Flow | Boundary Layer | Mach Cone | Resonant Frequency | Standing Wave | Acoustic Impedance | Nyquist Frequency | Fourier Transform |
    Avogadro Constant | Le Châtelier's Principle | Arrhenius Equation | Gibbs Free Energy | Activation Energy | Enthalpy of Formation | Enantiomer | Zwitterion | Titration Curve | Ion Exchange |
    Mohorovičić Discontinuity | Seismic Shadow Zone | Isostatic Rebound | Ophiolite | Batholith | Oxbow Lake | Karst Topography | Glacial Drumlin | Terminal Moraine | Aeolian Erosion |
    Thermohaline Circulation | Ekman Spiral | Coriolis Effect | Hadley Cell | Polar Vortex | Atmospheric River | Lenticular Cloud | Kelvin–Helmholtz Instability | Foehn Wind | Clausius–Clapeyron Relation |
    Endosymbiotic Theory | Convergent Evolution | Genetic Drift | Founder Effect | Hardy–Weinberg Equilibrium | Trophic Cascade | Ecological Succession | Carrying Capacity | Lichen Symbiosis | Mycorrhizal Network
  `),
} satisfies Record<Difficulty, string[]>;
