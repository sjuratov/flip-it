import type { Difficulty } from '../types';

const phrases = (list: string): string[] => list.trim().split(/\s*\|\s*/);

export const animalPhrases = {
  family: phrases(`
    Dog | Cat | Elephant | Giraffe | Lion | Tiger | Penguin | Dolphin | Kangaroo | Panda |
    Koala | Zebra | Gorilla | Cheetah | Hippopotamus | Rhinoceros | Flamingo | Octopus | Shark | Eagle |
    Owl | Parrot | Chameleon | Sloth | Hedgehog | Otter | Wolf | Fox | Bear | Rabbit |
    Hamster | Guinea Pig | Turtle | Frog | Crocodile | Iguana | Cobra | Rattlesnake | Hummingbird | Peacock |
    Toucan | Pelican | Seahorse | Jellyfish | Starfish | Clownfish | Stingray | Walrus | Seal | Polar Bear |
    Moose | Deer | Bison | Chimpanzee | Orangutan | Meerkat | Armadillo | Porcupine | Skunk | Raccoon |
    Chipmunk | Squirrel | Bat | Coyote | Hyena | Leopard | Camel | Llama | Horse | Donkey |
    Pig | Goat | Sheep | Chicken | Rooster | Duck | Goose | Swan | Hawk | Blue Whale |
    Cow | Turkey | Pigeon | Ostrich | Woodpecker | Crow | Goldfish | Sea Lion | Swordfish | Lobster |
    Crab | Shrimp | Snail | Earthworm | Ladybug | Butterfly | Honeybee | Mosquito | Grasshopper | Tarantula
  `),
  'brain-burn': phrases(`
    Axolotl | Narwhal | Platypus | Red Panda | Salamander | Elk | Lemur | Wombat | Jaguar | Pygmy Marmoset |
    Lynx | Gazelle | Antelope | Alpaca | Sandhill Crane | Peregrine Falcon | Vulture | Puffin | Komodo Dragon | Snow Leopard |
    Tasmanian Devil | Capybara | Aardvark | Anteater | Wildebeest | Water Buffalo | Yak | Ibex | Pronghorn | Badger |
    Stoat | Honey Badger | Opossum | Sugar Glider | Tree Kangaroo | Dingo | Warthog | Tapir | Manatee | Beluga Whale |
    Orca | Humpback Whale | Hammerhead Shark | Pufferfish | Electric Eel | Manta Ray | Flying Fish | Barracuda | Anglerfish | Piranha |
    Sea Cucumber | Sea Urchin | Hermit Crab | Horseshoe Crab | Cuttlefish | Giant Squid | Mantis Shrimp | Nautilus | Abalone | Krill |
    Poison Dart Frog | Gila Monster | Bearded Dragon | Gecko | Alligator Snapping Turtle | Newt | Boa Constrictor | Anaconda | Glass Lizard | Leatherback Turtle |
    Secretary Bird | Shoebill | Cassowary | Emu | Kiwi Bird | Kakapo | Kookaburra | Lyrebird | Roadrunner | Kingfisher |
    Albatross | Frigatebird | Condor | Snowy Owl | Turkey Vulture | Macaw | Cockatoo | Budgerigar | Quail | Pheasant |
    Praying Mantis | Stag Beetle | Dung Beetle | Atlas Moth | Luna Moth | Cicada | Firefly | Tiger Beetle | Velvet Ant | Water Strider
  `),
  genius: phrases(`
    Saiga Antelope | Okapi | Gerenuk | Nilgai | Markhor | Takin | Musk Ox | Vicuña | Pudu | Muntjac |
    Binturong | Fossa | Ringtail | Marbled Polecat | Margay | Pallas's Cat | Clouded Leopard | African Civet | Dhole | Maned Wolf |
    Aye-aye | Slow Loris | Tarsier | Gelada | Uakari | Golden Lion Tamarin | Sifaka | Indri | Drill Monkey | Colugo |
    Numbat | Quoll | Bilby | Marsupial Mole | Quokka | Echidna | Pangolin | Elephant Shrew | Naked Mole-Rat | Star-Nosed Mole |
    Vaquita | Ganges River Dolphin | Bowhead Whale | Dwarf Sperm Whale | Leopard Seal | Dugong | Goblin Shark | Frilled Shark | Cookiecutter Shark | Greenland Shark |
    Coelacanth | Oarfish | Hagfish | Lamprey | Arapaima | Gar | Mudskipper | Leafy Seadragon | Atlantic Wolffish | Sheepshead |
    Vampire Squid | Flamboyant Cuttlefish | Blue-Ringed Octopus | Portuguese Man-of-War | Giant Siphonophore | Deep-Sea Isopod | Yeti Crab | Coconut Crab | Spanish Dancer Nudibranch | Peacock Worm |
    Tuatara | Caecilian | Surinam Toad | Olm | Hellbender | Wallace's Flying Frog | Thorny Devil | Matamata Turtle | Tentacled Snake | Gharial |
    Hoatzin | Kagu | Oilbird | Sunbittern | Sword-Billed Hummingbird | Andean Cock-of-the-Rock | Resplendent Quetzal | Harpy Eagle | Great Bustard | Philippine Eagle |
    Goliath Birdeater | Pseudoscorpion | Whip Spider | Antlion | Dobsonfly | Hummingbird Hawkmoth | Giant Wētā | Orchid Mantis | Bombardier Beetle | Emerald Ash Borer
  `),
} satisfies Record<Difficulty, string[]>;

export const sportPhrases = {
  family: phrases(`
    Basketball | Soccer | Baseball | American Football | Tennis | Golf | Ice Hockey | Volleyball | Swimming | Gymnastics |
    Track and Field | Boxing | Wrestling | Martial Arts | Skateboarding | Surfing | Snowboarding | Skiing | Ice Skating | Rugby |
    Cricket | Badminton | Table Tennis | Archery | Fencing | Rowing | Sailing | Rock Climbing | Bowling | Dodgeball |
    Home Run | Slam Dunk | Touchdown | Penalty Kick | Free Throw | Hole in One | Hat Trick | Knockout Punch | Photo Finish | Goalkeeper |
    Olympic Games | World Cup | Super Bowl | World Series | Stanley Cup | Halftime Show | Victory Lap | Gold Medal | Referee | Scoreboard |
    Championship | Relay Race | Marathon | Sprint | Long Jump | High Jump | Pole Vault | Javelin Throw | Diving | Kayaking |
    Mountain Biking | Bobsled | Curling | Handball | Softball | Field Hockey | Cheerleading | Kickball | Tug of War | Sportsmanship |
    Billiards | Darts | Pickleball | Paddleboarding | Skydiving | Horseback Riding | Bull Riding | Formula One | NASCAR | Pit Stop |
    Finish Line | Starting Blocks | Locker Room | Mascot | Underdog | Overtime | Playoffs | Buzzer Beater | MVP Award | Team Captain |
    Red Card | Yellow Card | Corner Kick | Time-Out | Jump Rope | Punching Bag | Balance Beam | Roller Skating | Sledding | Personal Best
  `),
  'brain-burn': phrases(`
    Lacrosse | Water Polo | Grand Slam | March Madness | Triple Crown | BMX Racing | Triathlon | Decathlon | Hang Gliding | Motocross |
    Shot Put | Discus Throw | Hammer Throw | Hurdles | Race Walking | High Diving | Artistic Swimming | Butterfly Stroke | Breaststroke | Freestyle Relay |
    Bicycle Kick | Diving Header | Own Goal | Offside Trap | Handball Penalty | Injury Time | Nutmeg | Volley | Sweeper Keeper | Counterattack |
    Alley-Oop | Double Dribble | Pick and Roll | Shot Clock | Zone Defense | Triple-Double | Full-Court Press | Traveling Violation | Technical Foul | Lane Violation |
    Walk-Off Home Run | Perfect Game | Stolen Base | Designated Hitter | Sacrifice Fly | Ground-Rule Double | Bullpen | Curveball | Bunt | Double Play |
    Onside Kick | Hail Mary Pass | Line of Scrimmage | Quarterback Sneak | Two-Point Conversion | False Start | Pass Interference | Field Goal | Kick Return | Fair Catch |
    Power Play | Face-Off | Slap Shot | Empty-Net Goal | Penalty Box | Goaltender Interference | Icing | Puck Drop | Sudden Death | Shootout |
    Drop Shot | Double Fault | Ace Serve | Tie-Break | Match Point | Birdie | Bogey | Bunker Shot | Driving Range | Clubhouse Leader |
    Pommel Horse | Uneven Bars | Parallel Bars | Floor Routine | Trampoline Gymnastics | Figure Skating | Biathlon | Skeleton Racing | Ski Jumping | Speed Skating |
    Sumo | Judo | Taekwondo | Kickboxing | Road Cycling | Velodrome | Tour de France | Wimbledon | Ryder Cup | Daytona 500
  `),
  genius: phrases(`
    Kabaddi | Sepak Takraw | Bandy | Broomball | Gaelic Football | Hurling | Pesäpallo | Korfball | Basque Pelota | Pétanque |
    Skijoring | Monobob | Nordic Combined | Super-G | Telemark Skiing | Ski Mountaineering | Short Track Speed Skating | Quadruple Axel | Biellmann Spin | Death Spiral |
    Heptathlon | Steeplechase | Fosbury Flop | Anchor Leg | Negative Split | Fartlek | Pace Bunny | World Athletics Diamond League | Ekiden | Ultramarathon |
    Panenka Penalty | Rabona | Cruyff Turn | Gegenpressing | False Nine | Overlapping Fullback | Trivela | Bosman Ruling | Libero | Treble |
    Skyhook | Eurostep | Box-and-One Defense | Princeton Offense | Restricted Area Arc | Clear Path Foul | And-One | Flagrant Foul | Backcourt Violation | Help-Side Defense |
    Eephus Pitch | Balk | Infield Fly Rule | Immaculate Inning | Hit for the Cycle | Rule 5 Draft | Knuckleball | Mendoza Line | Squeeze Play | Can of Corn |
    Scorigami | Flea Flicker | Wildcat Formation | Nickel Defense | Coffin Corner Punt | Play-Action Pass | Red Zone | Cover Two | Pick Six | Franchise Tag |
    Gordie Howe Hat Trick | Neutral Zone Trap | The Michigan Goal | Two-Line Pass | Delayed Penalty | Butterfly Save | Five-Hole | Forecheck | Backcheck | Penalty Kill |
    Googly | Yorker | Leg Before Wicket | Silly Mid-Off | Switch Hit | Duckworth-Lewis-Stern Method | Follow-On | Golden Duck | Maiden Over | Paddle Sweep |
    Solheim Cup | Davis Cup | Laver Cup | Albatross in Golf | Stableford Scoring | Criterium | Keirin | Madison Race | Omnium | Parc Fermé
  `),
} satisfies Record<Difficulty, string[]>;

export const musicPhrases = {
  family: phrases(`
    The Beatles | Elvis Presley | Michael Jackson | Taylor Swift | Beyoncé | Queen | Bob Marley | Madonna | Prince | Elton John |
    Adele | Bruno Mars | Ed Sheeran | Billie Eilish | Drake | Rihanna | Lady Gaga | Ariana Grande | Justin Bieber | Dolly Parton |
    Guitar | Piano | Drums | Violin | Saxophone | Trumpet | Flute | Harmonica | Ukulele | Banjo |
    Cello | Tambourine | Xylophone | Accordion | Harp | Clarinet | Trombone | Tuba | Bagpipes | Maracas |
    Rock and Roll | Hip Hop | Jazz | Country Music | Classical Music | Heavy Metal | Reggae | Blues | Pop Music | Disco |
    Punk Rock | Electronic Music | Gospel | Soul Music | Folk Music | Dance Music | Concert | Music Festival | Karaoke | Choir |
    Orchestra | Marching Band | Boy Band | Duet | Solo Artist | One Hit Wonder | Album | Vinyl Record | Mixtape | Playlist |
    Music Video | Encore | Standing Ovation | Stage Dive | Crowd Surfing | Air Guitar | Microphone | Amplifier | Headphones | Boombox |
    Jukebox | Lullaby | National Anthem | Love Song | Drum Solo | Guitar Riff | Melody | Harmony | Chorus | Tempo |
    Beatboxing | Backup Singer | Movie Soundtrack | Ringtone | Grammy Award | Grand Piano | Tuning Fork | DJ Booth | Talent Show | Drumsticks
  `),
  'brain-burn': phrases(`
    Led Zeppelin | Pink Floyd | The Rolling Stones | Nirvana | David Bowie | Fleetwood Mac | AC/DC | ABBA | Metallica | Green Day |
    Aretha Franklin | Stevie Wonder | Tina Turner | Whitney Houston | Mariah Carey | Céline Dion | Amy Winehouse | Sade | Alicia Keys | Lauryn Hill |
    Kendrick Lamar | Jay-Z | Missy Elliott | Snoop Dogg | Outkast | Beastie Boys | The Black Eyed Peas | Gorillaz | Daft Punk | The Weeknd |
    Coldplay | Radiohead | The White Stripes | Foo Fighters | Arctic Monkeys | The Cure | Depeche Mode | The Clash | Tame Impala | Florence and the Machine |
    Rhythm and Blues | Acoustic Set | Bass Drop | Power Ballad | Song Bridge | Freestyle Rap | Roadie | Groupie | Rock and Roll Hall of Fame | Unplugged |
    Auto-Tune | Sheet Music | Metronome | Bass Clef | Treble Clef | Drum Machine | Synthesizer | Loop Pedal | Turntable Scratch | Capo |
    Mandolin | Oboe | Bassoon | French Horn | Vibraphone | Pedal Steel Guitar | Sitar | English Horn | Didgeridoo | Steelpan |
    Bluegrass | Bossa Nova | Salsa Music | Calypso | Ska | Grunge | Britpop | Motown | Funk | New Wave |
    Wolfgang Amadeus Mozart | Ludwig van Beethoven | Johann Sebastian Bach | Pyotr Ilyich Tchaikovsky | Frédéric Chopin | Antonio Vivaldi | George Gershwin | Louis Armstrong | Ella Fitzgerald | Duke Ellington |
    Bohemian Rhapsody | Smells Like Teen Spirit | Thriller | Jolene | Stairway to Heaven | Here Comes the Sun | Dancing Queen | Purple Rain | The Four Seasons | Moonlight Sonata
  `),
  genius: phrases(`
    Esperanza Spalding | Kamasi Washington | Art Blakey | Thelonious Monk | Sarah Vaughan | Charles Mingus | Alice Coltrane | Herbie Hancock | Sun Ra | Jaco Pastorius |
    Sister Rosetta Tharpe | Big Mama Thornton | Howlin' Wolf | Lead Belly | Fela Kuti | Miriam Makeba | Youssou N'Dour | Cesária Évora | Mulatu Astatke | Ali Farka Touré |
    Brian Eno | Cocteau Twins | Kraftwerk | Talk Talk | My Bloody Valentine | Portishead | Aphex Twin | Autechre | Boards of Canada | Ryuichi Sakamoto |
    John Cage | Béla Bartók | Edgard Varèse | Philip Glass | Steve Reich | Olivier Messiaen | Hildegard of Bingen | Clara Schumann | Florence Price | Samuel Coleridge-Taylor |
    Hurdy-Gurdy | Theremin | Ondes Martenot | Prepared Piano | Contrabassoon | Marimba | Nyckelharpa | Cimbalom | Kora | Shakuhachi |
    Gamelan | Qawwali | Highlife | Soukous | Choro | Fado | Tuvan Throat Singing | Gqom | Dub Reggae | Krautrock |
    Circle of Fifths | Tritone Substitution | Secondary Dominant | Picardy Third | Neapolitan Chord | Deceptive Cadence | Dorian Mode | Whole-Tone Scale | Microtonality | Equal Temperament |
    Polyrhythm | Hemiola | Metric Modulation | Backbeat | Syncopation | Swing Eighths | Twelve-Tone Row | Ostinato | Basso Continuo | Stretto |
    The Rite of Spring | Pictures at an Exhibition | The Well-Tempered Clavier | Kind of Blue | A Love Supreme | Bitches Brew | Pet Sounds | In the Aeroplane Over the Sea | Hounds of Love | The Miseducation of Lauryn Hill |
    Dead-Wax Etching | Tape Saturation | Sidechain Compression | Musique Concrète | Shepard Tone | Binaural Recording | Chamber Reverb | Direct Metal Mastering | Double Tracking | Sound-on-Sound Recording
  `),
} satisfies Record<Difficulty, string[]>;

export const moviesTvPhrases = {
  family: phrases(`
    Star Wars | Jurassic Park | The Lion King | Harry Potter and the Deathly Hallows – Part 2 | Finding Nemo | Toy Story | Frozen | The Avengers | Raiders of the Lost Ark | Back to the Future |
    E.T. the Extra-Terrestrial | Ghostbusters | The Wizard of Oz | Jaws | Forrest Gump | The Incredibles | Shrek | Inside Out | The Little Mermaid | Aladdin |
    Moana | Coco | Up | WALL-E | Ratatouille | Monsters, Inc. | Cars | Kung Fu Panda | Over the Hedge | Despicable Me |
    The Lego Movie | Home Alone | Mary Poppins | Charlie and the Chocolate Factory | The Princess Bride | Willy Wonka & the Chocolate Factory | Night at the Museum | Space Jam | Friends | The Simpsons |
    Full House | Sesame Street | Mister Rogers' Neighborhood | Jeopardy! | Wheel of Fortune | American Idol | Survivor | The Amazing Race | Dancing with the Stars | The Muppet Movie |
    Top Gun | Rocky | Titanic | The Matrix | Grease | The Sound of Music | King Kong | Godzilla | Mission: Impossible | Pirates of the Caribbean |
    The Hunger Games | Jumanji | Beetlejuice | Wicked | The Greatest Showman | Encanto | Brave | Tangled | Big Hero 6 | Zootopia |
    Soul | Turning Red | Luca | Elemental | Minions | The Croods | How to Train Your Dragon | Puss in Boots: The Last Wish | Sing | Trolls |
    The Parent Trap | Mrs. Doubtfire | The Karate Kid | Babe | The Goonies | The Addams Family | The Sandlot | The Grinch | The Polar Express | A Bug's Life |
    Cloudy with a Chance of Meatballs | Wreck-It Ralph | Lilo & Stitch | The Princess and the Frog | The Secret Life of Pets | Finding Dory | School of Rock | The Princess Diaries | Legally Blonde | Mean Girls
  `),
  'brain-burn': phrases(`
    The Office | Stranger Things | Game of Thrones | Breaking Bad | The Mandalorian | Squid Game | Avatar: The Last Airbender | Doctor Who | The X-Files | Buffy the Vampire Slayer |
    Gilmore Girls | Parks and Recreation | Brooklyn Nine-Nine | Modern Family | The Good Place | Arrested Development | Abbott Elementary | Community | Schitt's Creek | Curb Your Enthusiasm |
    The Crown | Downton Abbey | Bridgerton | The Queen's Gambit | The Handmaid's Tale | The White Lotus | Succession | Friday Night Lights | Ted Lasso | Only Murders in the Building |
    Lost | Better Call Saul | Severance | Black Mirror | The Last of Us | Yellowjackets | The Walking Dead | Battlestar Galactica | Star Trek: The Next Generation | Pushing Daisies |
    The Masked Singer | The Great British Bake Off | RuPaul's Drag Race | Project Runway | Top Chef | Shark Tank | MythBusters | Dirty Jobs | Planet Earth | The Twilight Zone |
    Interstellar | Inception | The Truman Show | The Sixth Sense | A Quiet Place | Get Out | Everything Everywhere All at Once | The Grand Budapest Hotel | The Social Network | Slumdog Millionaire |
    The Dark Knight | Spider-Man: Into the Spider-Verse | Casino Royale | Transformers: Dark of the Moon | The Bourne Identity | Ocean's Eleven | Die Hard | The Fugitive | Speed | Apollo 13 |
    Stand by Me | Good Will Hunting | The Shawshank Redemption | Dead Poets Society | Rain Man | Field of Dreams | Remember the Titans | Hidden Figures | The Pursuit of Happyness | A Beautiful Mind |
    La La Land | Mamma Mia! | Hairspray | Dreamgirls | Little Shop of Horrors | My Fair Lady | West Side Story | Singin' in the Rain | Fiddler on the Roof | The Rocky Horror Picture Show |
    Spirited Away | My Neighbor Totoro | Kiki's Delivery Service | The Iron Giant | The Road to El Dorado | Kubo and the Two Strings | Chicken Run | The Nightmare Before Christmas | Wallace & Gromit: The Curse of the Were-Rabbit | The Mitchells vs. the Machines
  `),
  genius: phrases(`
    Rashomon | Seven Samurai | Tokyo Story | Ikiru | Late Spring | Ugetsu | Tampopo | Woman in the Dunes | Shoplifters | Drive My Car |
    Breathless | The 400 Blows | Cléo from 5 to 7 | The Umbrellas of Cherbourg | The Rules of the Game | The Discreet Charm of the Bourgeoisie | The Wages of Fear | The Double Life of Véronique | Three Colors: Blue | Au Revoir les Enfants |
    Bicycle Thieves | La Dolce Vita | Cinema Paradiso | The Battle of Algiers | Rome, Open City | L'Avventura | The Conformist | Nights of Cabiria | Investigation of a Citizen Above Suspicion | The Conversation |
    Persona | The Seventh Seal | Fanny and Alexander | Wild Strawberries | Ordet | Babette's Feast | The Celebration | The Lives of Others | Wings of Desire | Run Lola Run |
    Stalker | Solaris | Andrei Rublev | Battleship Potemkin | Man with a Movie Camera | Come and See | The Cranes Are Flying | The Ascent | Daisies | Closely Watched Trains |
    In the Mood for Love | Chungking Express | A Brighter Summer Day | Yi Yi | Raise the Red Lantern | Farewell My Concubine | Maborosi | A Touch of Zen | Police Story | The Killer (1989) |
    Memories of Murder | Burning | The Handmaiden | Poetry (2010) | A Separation | Taste of Cherry | Close-Up (1990) | The Color of Pomegranates | Black Girl (1966) | Touki Bouki |
    The Red Shoes | Black Narcissus | The Third Man | Brief Encounter | Peeping Tom | Kind Hearts and Coronets | A Matter of Life and Death | The Long Good Friday | Local Hero | Withnail and I |
    Sunset Boulevard | All About Eve | Sweet Smell of Success | Ace in the Hole | The Night of the Hunter | The Killing | Badlands | The Long Goodbye | Nashville | The Last Picture Show |
    The Prisoner | The Leftovers | Halt and Catch Fire | Homicide: Life on the Street | I, Claudius | State of Play (2003) | The Singing Detective | Dekalog | Borgen | The Bureau (French TV series)
  `),
} satisfies Record<Difficulty, string[]>;

export const foodDrinkPhrases = {
  family: phrases(`
    Pizza | Sushi | Tacos | Hamburger | Hot Dog | French Fries | Grilled Cheese | Mac and Cheese | Chicken Nuggets | Fried Chicken |
    Spaghetti | Lasagna | Ravioli | Garlic Bread | Caesar Salad | Fish and Chips | Pancakes | Waffles | French Toast | Scrambled Eggs |
    Bacon | Cereal | Oatmeal | Bagel | Croissant | Donut | Cupcake | Birthday Cake | Chocolate Chip Cookie | Brownie |
    Ice Cream | Milkshake | Smoothie | Popsicle | Cotton Candy | Popcorn | Pretzel | Nachos | Guacamole | Salsa |
    Burrito | Quesadilla | Enchilada | Spring Roll | Fried Rice | Stir-Fry | Ramen | Dumpling | Pad Thai | Curry |
    Hummus | Falafel | Pita Bread | Kebab | Chili | Clam Chowder | Chicken Soup | Tomato Soup | Mashed Potatoes | Corn on the Cob |
    Baked Beans | Coleslaw | Onion Rings | Mozzarella Sticks | Buffalo Wings | BBQ Ribs | Pulled Pork | Fish Tacos | Lobster Roll | Shrimp Cocktail |
    Lemonade | Orange Juice | Apple Cider | Hot Chocolate | Root Beer Float | Iced Tea | Chocolate Milk | Strawberry Shortcake | Apple Pie | Pumpkin Pie |
    Cheesecake | Banana Split | Cinnamon Roll | Churro | Tiramisu | Candy Apple | Jelly Beans | Gummy Bears | Chocolate Bar | Bubble Gum |
    Trail Mix | Peanut Butter | Avocado Toast | Deviled Eggs | Cheese Platter | Fondue | Sourdough Bread | Cornbread | Biscuits and Gravy | Chicken Pot Pie
  `),
  'brain-burn': phrases(`
    Crème Brûlée | Panna Cotta | Profiteroles | Baked Alaska | Black Forest Cake | Pavlova | Sticky Toffee Pudding | Tres Leches Cake | Baklava | Flan |
    Affogato | Bubble Tea | Matcha Latte | Masala Chai | Eggnog | Horchata | Agua Fresca | Vietnamese Iced Coffee | Arnold Palmer | Shirley Temple |
    Beef Wellington | Shepherd's Pie | Chicken Cordon Bleu | Eggs Benedict | Croque Monsieur | Quiche Lorraine | French Onion Soup | Steak Tartare | Coq au Vin | Pot-au-Feu |
    Gnocchi | Risotto | Focaccia | Polenta | Arancini | Pasta Carbonara | Panzanella | Bruschetta | Calzone | Caprese Salad |
    Paella | Gazpacho | Patatas Bravas | Tortilla Española | Chorizo | Empanada | Arepa | Tamale | Elote | Chilaquiles |
    Carne Asada | Mole Poblano | Pozole | Ceviche | Churrasco | Jerk Chicken | Cubano Sandwich | Gallo Pinto | Ropa Vieja | Fried Plantains |
    Shawarma | Tabbouleh | Baba Ganoush | Shakshuka | Moussaka | Souvlaki | Spanakopita | Dolma | Tzatziki | Kibbeh |
    Chicken Tikka Masala | Samosa | Biryani | Saag Paneer | Dal Makhani | Tandoori Chicken | Garlic Naan | Lassi | Aloo Gobi | Kheer |
    Pho | Bánh Mì | Bún Chả | Satay | Nasi Goreng | Laksa | Tom Yum | Mango Sticky Rice | Papaya Salad | Rendang |
    Bibimbap | Kimchi | Bulgogi | Tteokbokki | Okonomiyaki | Takoyaki | Tonkatsu | Peking Duck | Mapo Tofu | Xiao Long Bao
  `),
  genius: phrases(`
    Kouign-Amann | Canelé | Paris-Brest | Île Flottante | Battenberg Cake | Dobos Torte | Sachertorte | Spotted Dick | Queen of Puddings | Clafoutis |
    Pastel de Nata | Picarones | Alfajores | Brigadeiro | Quesillo Venezolano | Cendol | Kuih Lapis | Gulab Jamun | Ras Malai | Tangyuan |
    Tepache | Pulque | Chicha Morada | Boza | Ayran | Salep | Amazake | Kvass | Teh Tarik | Sujeonggwa |
    Cassoulet | Aligot | Pissaladière | Brandade de Morue | Tarte Flambée | Bouillabaisse | Daube Provençale | Blanquette de Veau | Gougères | Pâté en Croûte |
    Canederli | Bagna Càuda | Ribollita | Pappa al Pomodoro | Cacio e Pepe | Vitello Tonnato | Fritto Misto | Ossobuco | Cacciucco | Pizzoccheri |
    Cachopo | Fabada Asturiana | Bacalhau à Brás | Açorda Alentejana | Francesinha | Espetada Madeirense | Käsespätzle | Labskaus | Sauerbraten | Obatzda |
    Koshari | Ful Medames | Molokhia | Mujadara | Mansaf | Maqluba | Fesenjan | Ghormeh Sabzi | Ash Reshteh | Chelo Kebab |
    Doro Wat | Injera | Shiro Wat | Jollof Rice | Egusi Soup | Suya | Thieboudienne | Mafé | Sosaties | Bunny Chow |
    Pani Puri | Dhokla | Dabeli | Hyderabadi Haleem | Rogan Josh | Puttu and Kadala Curry | Fish Ambul Thiyal | Kottu Roti | Khao Soi | Miang Kham |
    Assam Laksa | Larb | Bánh Xèo | Amok Trey | Mohinga | Sinigang | Laing | Hainanese Chicken Rice | Chawanmushi | Doenjang Jjigae
  `),
} satisfies Record<Difficulty, string[]>;
