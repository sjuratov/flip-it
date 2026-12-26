import type { Difficulty } from '../types';

const phrases = (text: string): string[] => text.trim().split(/\s*\|\s*/);

export const jobsPhrases = {
  family: phrases(`
    Firefighter | Astronaut | Chef | Doctor | Pilot | Teacher | Police Officer | Veterinarian | Dentist | Nurse |
    Lifeguard | Mechanic | Electrician | Plumber | Carpenter | Farmer | Baker | Butcher | Barber | Tailor |
    Librarian | Janitor | Bus Driver | Taxi Driver | Train Conductor | Mail Carrier | Garbage Collector | Construction Worker | Architect | Scientist |
    Photographer | Journalist | News Anchor | Actor | Comedian | Magician | Clown | Zookeeper | Dog Walker | Pet Groomer |
    Park Ranger | Ski Instructor | Personal Trainer | Judge | Lawyer | Detective | Spy | Bodyguard | Security Guard | Flight Attendant |
    Ship Captain | Truck Driver | Race Car Driver | Weather Forecaster | Florist | Hair Stylist | Makeup Artist | Beekeeper | Lumberjack | Sports Referee |
    Ice Cream Truck Driver | Balloon Artist | Babysitter | Crossing Guard | School Principal | Cashier | Waiter | Camp Counselor | Voice Actor | Yoga Instructor |
    Pizza Delivery Driver | Handyman | Roofer | Milk Delivery Driver | Tour Guide | Gardener | Fisherman | Window Cleaner | Chimney Sweep | Locksmith |
    Cobbler | Sign Painter | House Painter | Crane Operator | Forklift Driver | Tow Truck Driver | Ambulance Driver | Ticket Taker | Usher | Bellhop |
    Hotel Receptionist | Newspaper Delivery Kid | Lifeboat Crew Member | Skateboard Instructor | Orchestra Conductor | Piano Teacher | Wedding Planner | Dance Teacher | Gymnastics Coach | Fireworks Designer
  `),
  'brain-burn': phrases(`
    Biologist | Chemist | Pharmacist | Surgeon | Paramedic | Stunt Double | Movie Director | Camera Operator | Scuba Instructor | Surf Coach |
    Nutritionist | Therapist | Social Worker | Firefighting Pilot | Submarine Operator | Astronomer | Geologist | Paleontologist | Archaeologist | Museum Curator |
    Art Dealer | Auctioneer | Jeweler | Tattoo Artist | Fashion Designer | Interior Designer | Graphic Designer | Video Game Tester | Software Developer | Robotics Engineer |
    Blacksmith | Glassblower | Potter | Puppeteer | Radio DJ | Pastry Chef | Food Critic | Cookbook Editor | Restaurant Owner | Sound Engineer |
    Costume Designer | Set Designer | Scriptwriter | Casting Director | Film Editor | Theater Stage Manager | Light Technician | Music Producer | Choreographer | Music Arranger |
    Court Reporter | Court Interpreter | Bailiff | Criminal Defense Lawyer | Patent Examiner | Insurance Agent | Private Investigator | Customs Officer | Search and Rescue Diver | Air Traffic Controller |
    City Planner | Civil Engineer | Building Inspector | Structural Engineer | Surveyor | Cartographer | Landscape Architect | Solar Panel Installer | Wind Turbine Technician | Elevator Technician |
    Dental Hygienist | Optometrist | Speech Therapist | Physical Therapist | Occupational Therapist | Midwife | Radiology Technician | Laboratory Technician | Pharmacy Technician | Emergency Dispatcher |
    Sheep Shearer | Farrier | Bicycle Courier | Bookbinder | Clock Repairer | Piano Tuner | Furniture Restorer | Upholsterer | Musical Instrument Maker | Boat Builder |
    Train Dispatcher | Freight Broker | Crane Signalperson | Freight Train Engineer | Bicycle Mechanic | Driving Examiner | Race Starter | Scorekeeper | Equipment Manager | Sports Commentator
  `),
  genius: phrases(`
    Actuary | Audiologist | Cytotechnologist | Ethnomusicologist | Gerontologist | Hydrologist | Ichthyologist | Lexicographer | Mycologist | Numismatist |
    Ornithologist | Palynologist | Primatologist | Seismologist | Speleologist | Toxicologist | Virologist | Linguistic Anthropologist | Occupational Hygienist | Forensic Accountant |
    Perfumer | Sommelier | Cooper | Milliner | Luthier | Etcher | Gilder | Silversmith | Wheelwright | Horologist |
    Art Conservator | Textile Conservator | Paper Conservator | Manuscript Illuminator | Architectural Model Maker | Architectural Acoustician | Heritage Interpreter | Museum Preparator | Provenance Researcher | Auction Cataloguer |
    Foley Artist | Dubbing Director | Script Supervisor | Intimacy Coordinator | Continuity Editor | Digital Colorist | Dialogue Editor | Location Scout | Scenic Carpenter | Rigging Technician |
    Anesthesiologist | Prosthetist | Orthotist | Perfusionist | Genetic Counselor | Medical Dosimetrist | Histotechnologist | Rehabilitation Engineer | Sleep Technologist | Clinical Neuropsychologist |
    Nematologist | Dendrochronologist | Geoarchaeologist | Soil Microbiologist | Marine Mammal Observer | Restoration Ecologist | Glaciologist | Volcanologist | Geomorphologist | Limnologist |
    Exhibition Registrar | Rare Book Librarian | Data Archivist | Rights and Permissions Editor | Indexer | Fact Checker | Oral Historian | Dialect Coach | Diplomatic Interpreter | Technical Illustrator |
    Supply Chain Analyst | Customs Broker | Claims Adjuster | Title Examiner | Trust Officer | Labor Arbitrator | Pension Administrator | Legislative Drafter | Accessibility Auditor | Energy Efficiency Assessor |
    Harbor Pilot | Hydrographic Surveyor | Shipwright | Sailmaker | Rope Access Technician | Avalanche Forecaster | Funicular Operator | Rail Traffic Controller | Trenchless Pipe Technician | Pipeline Corrosion Inspector
  `),
} satisfies Record<Difficulty, string[]>;

export const holidaysPhrases = {
  family: phrases(`
    Christmas | Halloween | Birthday Party | Fireworks | Thanksgiving | Easter | New Year's Eve | Valentine's Day | Fourth of July | Trick or Treat |
    Easter Egg Hunt | Candy Cane | Gingerbread House | Snowman | Reindeer | Santa Claus | Elf on the Shelf | Christmas Tree | Gift Wrapping | Stocking Stuffer |
    Ugly Sweater | Jingle Bells | Snow Globe | Jack-o'-Lantern | Haunted House | Costume Party | Witch Hat | Vampire Fangs | Halloween Mask | Spiderweb |
    Zombie Walk | Party Hat | Confetti | Surprise Party | Piñata | Birthday Candles | Party Favor | Treasure Hunt | Freeze Dance | Limbo Dance |
    Turkey Dinner | Parade Float | Sparklers | Firecracker | Flag Waving | Barbecue Cookout | Picnic Blanket | Egg Decorating | Easter Bunny | Chocolate Egg |
    Spring Flowers | Love Letter | Rose Bouquet | Candy Heart | April Fools' Day | Mother's Day | Father's Day | Graduation Cap | Diploma | Cap and Gown |
    School Dance | Prom Night | Baby Shower | Wedding Cake | Wedding Rings | First Dance | Bouquet Toss | Retirement Party | Anniversary | Family Reunion |
    Block Party | Caroling | Hot Cocoa | Sleigh Ride | Ice Skating Rink | Snowball Fight | Paper Snowflake | Christmas Stocking | Christmas Lights | Christmas Eve |
    Christmas Morning | Gift Bag | Gift Tag | Christmas Wreath | Nativity Scene | Santa Hat | Elf Shoes | Santa's Sleigh | Christmas Star | Letters to Santa |
    Easter Basket | Easter Bonnet | Chocolate Bunny | Jelly Bean Hunt | Party Streamers | Birthday Card | Christmas Cracker | Wedding Bells | Wedding Veil | Flower Girl
  `),
  'brain-burn': phrases(`
    Mistletoe | Nutcracker | Bobbing for Apples | Mummy Wrap | Balloon Animals | Cranberry Sauce | Cornucopia | Pilgrim Hat | Gravy Boat | Cupid |
    Heart-Shaped Box | Groundhog Day | Leap Year | Housewarming | Potluck Dinner | Advent Calendar | Menorah | Dreidel | Countdown Clock | New Year's Resolution |
    Christmas Pageant | Christmas Village Display | Tree Lighting Ceremony | Tinsel Garland | Midnight Mass | Ugly Sweater Contest | Reindeer Games | Santa's Workshop | Holiday Photo Card | Holiday Window Display |
    Secret Santa | White Elephant Gift Exchange | Office Holiday Party | Christmas Market | Boxing Day | Twelve Days of Christmas | Yule Log | Winter Solstice | First Footing | Polar Bear Plunge |
    Lunar New Year | Red Envelope | Dragon Dance | Lion Dance | Lantern Festival | Mid-Autumn Festival | Mooncake | Chuseok | International Women's Day | Spring Equinox |
    Diwali | Rangoli | Diya Lamp | Holi | Raksha Bandhan | Ramadan | Eid al-Fitr | Seder Plate | Passover | Hanukkah Gelt |
    Latke Frying | Kwanzaa | Kinara | Juneteenth | Labor Day | Memorial Day | Veterans Day | Earth Day | Arbor Day | Martin Luther King Jr. Day |
    Mardi Gras | Mardi Gras Beads | King Cake Baby | Shrove Tuesday | Ash Wednesday | Lent | Palm Sunday | Good Friday | Day of the Dead | Sugar Skull |
    Ofrenda | Marigold Garland | Oktoberfest | May Day | Maypole Dance | Saint Patrick's Day | Shamrock Pin | Pot of Gold | Senior Prom Corsage | Capping Ceremony |
    Ring Bearer | Wedding Rehearsal | Wedding Toast | Wedding Guest Book | Rehearsal Dinner | Garter Toss | Wedding Vow Renewal | Ribbon-Cutting Ceremony | Coming-of-Age Party | Quinceañera
  `),
  genius: phrases(`
    Wassailing | Boar's Head Carol | Christingle | Advent Wreath | St. Lucia Crown | St. Nicholas Shoe Tradition | Hiding the Christmas Pickle | Burning of the Yule Goat | Réveillon Dinner | Las Posadas |
    Three Kings Day | Rosca de Reyes | La Befana | Little Christmas | St. Stephen's Day | Plough Monday | Candlemas | Twelfth Night Revels | Mari Lwyd | Saturnalia |
    Hogmanay | The Edinburgh Torchlight Procession | Spanish Twelve Grapes Tradition | Joya no Kane | Hatsumōde | Kagami Mochi | Ōsōji | Seollal Bowing Ceremony | Lunar New Year Reunion Dinner | Lo Hei Prosperity Toss |
    Qingming Festival | Dragon Boat Festival | Zongzi Wrapping | Double Ninth Festival | Ghost Festival Lanterns | Obon | Bon Odori | Setsubun Bean Throwing | Hinamatsuri Doll Display | Tanabata Wish Strips |
    Nowruz | Haft-Sin Table | Chaharshanbe Suri | Yalda Night | Rosh Hashanah | Tashlich | Yom Kippur | Sukkah Decorating | Four Questions of Passover | Afikoman Hunt |
    Shavuot | Simchat Torah | Purim Spiel | Hamantaschen | Tu BiShvat Seder | Hanukkah Candle Blessing | Sufganiyot | Mimouna | Eid al-Adha | Laylat al-Qadr |
    Onam Flower Carpet | Vishu Kani | Pongal Rice Boiling | Baisakhi | Bihu | Navratri Garba | Durga Puja | Dussehra Effigy | Govardhan Puja | Bhai Dooj Tilak |
    Songkran | Loy Krathong | Yi Peng Lantern Release | Thingyan | Nyepi Day of Silence | Galungan Penjor | Vesak Lantern Parade | Pchum Ben | Inti Raymi | Matariki |
    Waitangi Day | ANZAC Dawn Service | Bastille Day Military Parade | Tartan Day | Burns Night | Address to a Haggis | Guy Fawkes Night | Trafalgar Day | Poppy Wreath Laying | Remembrance Sunday |
    Walpurgis Night | Fastelavn Barrel Game | Krampus Parade | Swiss Fasnacht | Cologne Carnival | Battle of the Oranges | La Tomatina | Fête de la Musique | Festa Junina | Congada Procession
  `),
} satisfies Record<Difficulty, string[]>;

export const everydayLifePhrases = {
  family: phrases(`
    Alarm Clock | Traffic Jam | Homework | Selfie | Grocery Shopping | Doing Laundry | Washing Dishes | Brushing Teeth | Making the Bed | Taking a Shower |
    Packing Lunch | Walking the Dog | Checking Email | Charging a Phone | Lost Keys | Stubbed Toe | Sneezing Fit | Yawning | Hiccups | Paper Cut |
    Burnt Toast | Spilled Coffee | Tangled Headphones | Dead Battery | Flat Tire | Waiting in Line | Doorbell Ringing | Microwave Beeping | Snooze Button | Morning Stretch |
    Bubble Bath | Hair Dryer | Ironing Clothes | Folding Laundry | Vacuuming | Taking Out Trash | Mowing the Lawn | Watering Plants | Raking Leaves | Shoveling Snow |
    Changing a Light Bulb | Painting a Wall | Hanging a Picture | Moving Furniture | Remote Control | Couch Potato | Channel Surfing | Binge Watching | Movie Night Popcorn | Board Game Night |
    Jigsaw Puzzle | Crossword Puzzle | Sudoku | Reading a Book | Bedtime Story | Night Light | Pillow Fort | Breakfast in Bed | Lunch Break | Dinner Table |
    Setting the Table | Washing Hands | Tying Shoes | Buttoning a Shirt | Zipping a Jacket | Umbrella | Raincoat | Sunscreen | Sunglasses | Backpack |
    Lunchbox | Water Bottle | Sticky Note | Paper Clip | Rubber Band | Tape Dispenser | Scissors | Stapler | Pencil Sharpener | Eraser |
    Calculator | Flashlight | Spare Batteries | Extension Cord | Power Outlet | Light Switch | Smoke Detector | Thermostat | Doorknob | Window Blinds |
    Mailbox | Welcome Mat | Garden Hose | Trash Can | Recycling Bin | Piggy Bank | Coin Jar | Grocery List | Feeding the Cat | Losing a Baby Tooth
  `),
  'brain-burn': phrases(`
    Running Late | Hitting All the Red Lights | Forgetting Where You Parked | Circling the Block for Parking | Parallel Parking | Jump-Starting a Car | Checking Tire Pressure | Scraping Ice off a Windshield | Refilling the Gas Tank | Missing the Bus |
    Returning a Library Book | Picking Up a Prescription | Dropping Off Dry Cleaning | Flipping Through a Magazine | Taking a Number at the Deli | Clipping Coupons | Checking the Expiration Date | Unloading Groceries | Forgetting the Reusable Bags | Self-Checkout |
    Cleaning the Lint Trap | Steaming a Suit | Separating Whites and Colors | Removing a Stubborn Stain | Threading a Needle | Sewing on a Button | Hemming a Pair of Pants | Polishing Shoes | Smudging Wet Nail Polish | Running Out of Shampoo |
    Resetting a Password | Setting Up Voicemail | Clearing the Browser History | Muting a Group Chat | Putting a Call on Speaker | Pairing Wireless Headphones | Looking for a Signal | Scanning a QR Code | Turning On Captions | Updating an App |
    Resetting the Router | Untangling a Charging Cable | Searching for a Lost Earbud | Reading the Fine Print | Checking the Weather App | Signing for a Package | Tracking a Delivery | Redirecting a Package | Putting the Mail on Hold | Shredding Old Bills |
    Bleeding a Radiator | Setting the Thermostat Schedule | Replacing a Shower Curtain Liner | Tightening a Loose Hinge | Unclogging the Drain | Plunging the Toilet | Swapping the Air Filter | Testing a Doorbell | Resetting a Tripped Breaker | Replacing a Faucet Washer |
    Defrosting the Freezer | Peeling Off a Price Sticker | Seasoning a Cast-Iron Pan | Stacking the Dishwasher | Sharpening a Kitchen Knife | Lining a Baking Sheet | Refilling a Soap Dispenser | Squeezing the Last Drop of Ketchup | Opening a Stuck Jar | Using Up Leftovers |
    Assembling Flat-Pack Furniture | Measuring for New Curtains | Fixing a Squeaky Door | Spot Cleaning the Carpet | Flipping the Mattress | Making Up the Guest Bed | Sorting a Junk Drawer | Rearranging the Bookshelf | Checking Under the Couch Cushions | Putting a Duvet Cover On |
    Labeling Storage Boxes | Donating Old Clothes | Setting Up a Garage Sale | Carrying All the Groceries in One Trip | Chasing a Rolling Shopping Cart | Replacing Wiper Blades | Reversing Into the Driveway | Finding a Shortcut to Work | Taking the Stairs Two at a Time | Holding the Elevator Door |
    Sharing a Desk Calendar | Refilling Printer Paper | Clearing a Paper Jam | Joining a Video Call | Setting an Out-of-Office Reply | Roommate Chore Chart | Meal Prepping | Carpool Pickup | Asking for a Receipt | Splitting the Dinner Bill
  `),
  genius: phrases(`
    Reconciling a Bank Statement | Scheduling an Automatic Transfer | Setting a Spending Limit | Tracking a Pending Card Charge | Setting Up Direct Deposit | Filing an Expense Report | Freezing a Lost Bank Card | Catching a Duplicate Charge | Renewing a Lease | Recording a Move-In Inspection |
    Reading the Water Meter | Booking a Service Appointment | Transferring the Utility Account | Registering a Warranty | Requesting a Repair Estimate | Reading the Energy Bill | Comparing Insurance Deductibles | Renewing Vehicle Registration | Redirecting the Mail After a Move | Claiming a Lost Parcel |
    Calibrating the Bathroom Scale | Programming a Sprinkler Timer | Turning Off the Main Water Valve | Weatherstripping a Window | Recaulking a Bathtub | Testing a Carbon Monoxide Alarm | Flushing a Water Heater | Unsticking a Garbage Disposal | Replacing a Toilet Flapper | Cleaning the Range Hood Filter |
    Rebalancing a Washing Machine | Cleaning the Refrigerator Coils | Descaling a Coffee Maker | Cleaning a Dishwasher Filter | Venting a Portable Air Conditioner | Regrouting a Bathroom Floor | Installing a Drywall Anchor | Finding a Wall Stud | Leveling a Wobbly Table | Using a Circuit Breaker Directory |
    Putting the Duvet in Storage | Mending an Invisible Hem | Blocking a Knitted Sweater | Treating a Rust Stain | Removing Pilling from a Sweater | Getting Candle Wax out of Fabric | Checking the Care Label for Shrinkage | Restringing a Hoodie | Shortening a Watch Band | Measuring for Compression Socks |
    Zeroing a Kitchen Scale | Organizing the Freezer by Date | Rotating the Pantry Stock | Updating the Home Inventory | Kitchener Stitch | Folding a Fitted Sheet | Pressing a Crease into Pants | Starting a Kitchen Compost Caddy | Cleaning a Sourdough Jar | Sharpening a Reel Mower |
    Sharing Access to a Digital Calendar | Restoring from a Phone Backup | Setting Up Two-Factor Authentication | Syncing a Shared Shopping List | Reconciling Duplicate Contacts | Installing a Color Profile | Digitizing Old Receipts | Connecting a Wi-Fi Extender | Exporting a Password Vault | Silencing Unknown Callers |
    Checking a Document's Revision History | Transferring Ownership of a Shared File | Converting a Handwritten Note to Text | Straightening a Scanned Page | Turning On Do Not Disturb Exceptions | Scheduling a Batch of Emails | Creating a Desktop Shortcut | Cleaning a Printer Nozzle | Replacing a Toner Cartridge | Deleting Saved Autofill Addresses |
    Filing for a Parking Permit | Checking a Refurbished Item's Return Policy | Submitting a Price Match Request | Filing a Warranty Claim | Booking a Bulk Trash Collection | Scheduling Appliance Recycling | Returning a Product Without a Receipt | Getting a Store Credit Instead of a Refund | Redeeming an Expiring Reward | Setting Aside a Rainy-Day Fund |
    Calculating Cost per Wash | Comparing Unit Prices | Guessing Which Bin Takes the Takeout Container | Remembering a Password Hint | Keeping a Plant-Watering Schedule | Rescheduling a Seamstress Appointment | Unsubscribing from a Trial Before Renewal | Organizing a Neighborhood Tool Swap | Updating the Emergency Contact Form | Packing a Donation Box for the Thrift Store
  `),
} satisfies Record<Difficulty, string[]>;

export const travelAdventurePhrases = {
  family: phrases(`
    Road Trip | Camping | Scuba Diving | Hot Air Balloon | Safari | Cruise Ship | Backpacking | Mountain Climbing | White-Water Rafting | Zip Line |
    Snorkeling | Canoeing | Fishing Boat | Houseboat | Submarine Tour | Helicopter Ride | Sightseeing Bus | Train Journey | Sleeper Car | Ferry Ride |
    Cable Car | Gondola Ride | Camel Ride | Dog Sledding | Cave Exploring | Volcano Hiking | Jungle Trek | Rainforest Walk | Waterfall Hike | Stargazing |
    Sunrise Hike | Sunset Cruise | Beach Bonfire | Sandcastle Building | Lighthouse Visit | Treasure Map | Airport Terminal | Boarding Pass | Window Seat | Luggage Carousel |
    Hotel Check-In | Room Service | Swimming Pool | Rooftop View | Street Food | Local Market | Souvenir Shop | Photo Album | Travel Journal | Sending Postcards Home |
    National Park | Wildlife Sanctuary | Bird Watching | Whale Watching | Deep-Sea Fishing | River Cruise | Treehouse Hotel | Igloo Stay | Pitching a Tent | Campfire Cooking |
    Sleeping Bag | Hiking Boots | Bug Spray | First Aid Kit | Binoculars | Walking Stick | Canteen | Hammock | Picnic Spot | Mountain Peak |
    Hidden Beach | Sea Cave | Ancient Ruins | Beach Towel | Beach Umbrella | Shell Collecting | Swimming with Dolphins | Train Ticket | Carry-On Bag | Suitcase Tag |
    Packing a Suitcase | Hotel Key Card | Travel Pillow | Folding a Map | Asking for Directions | Reading Road Signs | Crossing a Bridge | Rest Stop | Scenic Drive | Bridge Toll Booth |
    Building a Campfire | Roasting Marshmallows | Visiting a Water Park | Dockside Fishing | Beachcombing | Paddleboat Ride | Aquarium Visit | Castle Tour | Museum Gift Shop | Train Platform
  `),
  'brain-burn': phrases(`
    Parasailing | Jet Skiing | Snowmobiling | Ice Climbing | Glacier Tour | Tide Pool | Island Hopping | Compass Navigation | Passport Stamp | Currency Exchange |
    Language Barrier | Lost in Translation | Scenic Overlook | Train Compartment | Overnight Bus | Layover | Customs Checkpoint | Baggage Allowance | Airport Shuttle | Airport Lost and Found |
    Gate Change | Boarding Group | Lost Luggage | Window Seat Swap | Emergency Exit Row | Overhead Bin | Turbulence | Flight Delay | Red-Eye Flight | Jet Lag |
    Hotel Concierge | Do Not Disturb Sign | Continental Breakfast | Hostel Bunk | Vacation Rental | Late Checkout | Luggage Storage | Hotel Wake-Up Call | Local Phrasebook | Travel Adapter |
    Walking Tour | Audio Guide | Open-Air Museum | Historic Battlefield Tour | Sculpture Trail | Architectural Walking Route | Market Bargaining | Farm Stay | Vineyard Tour | Tea Plantation Visit |
    Sand Dune Trek | Canyon Walk | Lava Tube Tour | Salt Flat Crossing | Geyser Field Walk | Fossil Hunting | Geocaching | Geothermal Pool | Suspension Footbridge | Rope Bridge Crossing |
    Wildlife Tracking | Game Drive | Dawn Bird Count | Bat Cave Tour | Turtle Nest Watch | Penguin Colony Visit | Seal Watching | Glass-Bottom Boat | Mangrove Boardwalk | Underwater Photography |
    Trailhead Sign | Switchback Trail | Hiking Permit | Backcountry Campsite | Campground Reservation | Trail Marker | Creek Crossing | Filtering Stream Water | Bear-Proof Food Locker | Hanging a Bear Bag |
    Winter Trailhead | Snowshoe Trek | Ice Cave Tour | Mountain Hut | Bivouac Shelter | Ferry Crossing in Fog | Border Crossing | Scenic Rail Route | Heritage Railway | Narrowboat Holiday |
    Bicycle Touring | Bicycle Ferry | Long-Distance Trail | Trail Register | Trail Detour | Night Train | Canal Lock | Pedestrian Tunnel | Coastal Footpath | Desert Stargazing
  `),
  genius: phrases(`
    Open-Jaw Flight | Codeshare Flight | Stopover Visa | Transit Without Visa | Minimum Connection Time | Involuntary Flight Rerouting | Airline Standby List | Ramp Bus Boarding | Interline Baggage Transfer | Fifth-Freedom Flight |
    Onward Travel Requirement | Passport Validity Rule | Visa on Arrival | Transit Hotel | Carnet de Passages | International Driving Permit | Return Ticket Inspection | Duty-Free Allowance | Agricultural Customs Declaration | Temporary Vehicle Import |
    Repositioning Cruise | Tender Port | Expedition Zodiac Landing | Harbor Pilot Transfer | Shallow-Draft Ferry | Tidal Causeway Crossing | Canal Staircase Lock | Icebreaker Voyage | Fjord Passage | Transoceanic Freighter Voyage |
    Funicular Railway | Cog Railway Ascent | Spiral Railway Tunnel | Standard-Gauge Transfer | Break of Gauge | Rail Replacement Bus | Platform Change at the Terminus | Request Stop Train | Railcar Turntable | Motorail Journey |
    Transhumance Trail | Via Ferrata Traverse | High-Altitude Acclimatization | Glacial Moraine Traverse | Scree Slope Descent | Hut-to-Hut Traverse | Walking a Ridgeline in Fog | Nighttime Ascent to a Pass | Base Camp Supply Cache | Portaledge Bivouac |
    Wayfinding by Cairns | Dead Reckoning | Resection by Compass | Reading Contour Lines | Magnetic Declination | Microspikes on Packed Snow | Whiteout Navigation | Avalanche Beacon Check | Low-Tide Crossing Window | Glacial Outwash Crossing |
    Potholing Expedition | Cenote Swim | Bioluminescent Bay Tour | Packrafting Traverse | Komodo Dragon Trek | Treetop Canopy Walk | Dhow Crossing | Silfra Fissure Snorkel | Dugout Canoe Expedition | Kelp Forest Dive |
    Overland Silk Road Route | Mongolian Ger Stay | Japanese Pilgrim Lodging | Caminito del Rey Walk | Annapurna Circuit | Te Araroa Thru-Hike | The Lycian Way | Ice Hotel Check-In | Tundra Buggy Excursion | Patagonian Estancia Stay |
    Dry-Season Water Cache | Monsoon Route Diversion | Trail Reroute Around a Washed-Out Bridge | Weather Hold at Base Camp | Satellite Messenger Check-In | Leaving a Float Plan | Backcountry Food Drop | Assembling a Camp in the Dark | Setting Up a Groundsheet in the Wind | Arriving After the Last Ferry |
    Recovering a Confiscated Travel Item | Settling a Hotel City Tax | Coordinating a Host-Language Homestay | Requesting a Lost Passport Replacement | High-Altitude Rail Journey | Crossing a Date Line | Ferry Service Suspended at Low Tide | Train Car Transfer at the Border | Trekking Permit Lottery | Booking an Unstaffed Mountain Refuge
  `),
} satisfies Record<Difficulty, string[]>;

export const funnySillyPhrases = {
  family: phrases(`
    Chicken Dance | Pillow Fight | Brain Freeze | Belly Flop | Food Fight | Whoopee Cushion | Slipping on a Banana Peel | Pie in the Face | Tickle Monster | Tongue Twister |
    Funny Face | Crossing Your Eyes | Double Chin | Wiggling Your Ears | Nose Whistle | Armpit Fart | Silly Walk | Moonwalk | Robot Dance | Worm Dance |
    Floss Dance | Sprinkler Dance | Dad Joke | Knock-Knock Joke | Prank Call | Rubber Chicken | Joy Buzzer | Squirting Flower | Fake Mustache | Clown Nose |
    Silly String | Popping Bubble Wrap | Kazoo Solo | Speed Walking | Power Nap | Sleepwalking | Snoring | Sleep Talking | Bedhead | Bad Hair Day |
    Mismatched Socks | Inside-Out Shirt | Backwards Hat | Milk Mustache | Spaghetti Slurp | Butterfingers | Two Left Feet | Nervous Laugh | Snort Laugh | Spit Take |
    Slow-Motion Run | Invisible Wall | Air Drums | Lip-Sync Battle | Karaoke Fail | Photobomb | Bunny Ears Photo | Duck Face | Fish Face | Sticking Out Your Tongue |
    Eye Roll | Jazz Hands | Spirit Fingers | Thumb War | Paper Airplane | Spitball | Belly Button Lint | Sock Puppet | Shadow Puppet | Hand Turkey |
    Finger Painting | Mud Pie | Cannonball Splash | Belly Laugh | Giggle Fit | Happy Tears | Ugly Cry Face | Victory Dance | Fist Pump | Chest Bump |
    Missing a High Five | Awkward Handshake | Secret Handshake | Blanket Burrito | Trying Not to Laugh | Googly Eyes | Giant Foam Finger | Squeaky Shoes | Wobbly Knees | Walking on Tiptoe |
    Blowing a Raspberry | Cheeks Full of Marshmallows | Blowing a Bubble That Pops on Your Nose | Eating With Your Eyes Closed | Balancing a Spoon on Your Nose | Spoon on a String | Running With Flippers | Sneaking Past a Sleeping Cat | A Dog Chasing Its Tail | A Cat in a Cardboard Box
  `),
  'brain-burn': phrases(`
    Armchair Quarterback | Couch Surfing | Wardrobe Malfunction | Sunburn Tan Lines | Food Coma | Hangry | Stage Fright | Awkward Silence | Interpretive Dance | Laughing Until You Cry |
    Waving at the Wrong Person | Thanking a Vending Machine | Forgetting the Punchline | Laughing at Your Own Joke | Laughing at the Wrong Moment | Telling a Joke Nobody Gets | Clapping in Mittens | Clapping Between Movements | Applauding a Microwave | Opening Your Umbrella Indoors |
    Sneezing With a Mouthful of Cereal | Trying to Sneeze Quietly | Stifling a Yawn in a Meeting | Blowing Out Someone Else's Candles | Hiccuping Through a Speech | Whispering Into a Megaphone | Talking With a Mouth Full of Crackers | Mistaking Hand Soap for Lotion | Getting a Piece of Lettuce Stuck in Your Teeth | Spilling Popcorn During the Quiet Part |
    A Sock Stuck to Your Shirt | Toilet Paper Stuck to Your Shoe | Wearing a Tie as a Headband | Losing a Flip-Flop in Mud | Both Legs in One Pant Leg | Wearing Your Sweater Backward | Glasses Over Glasses | Bowing With Your Eyes Closed | Using Your Sleeve as a Napkin | Oven Mitts as Slippers |
    Running Into a Screen Door | Pushing a Pull Door | Walking Into the Wrong Classroom | A Fridge Light Inspection | Trying to Walk on a Polished Floor in Socks | Tripping Over Your Own Shadow | Trying to Catch Confetti | Losing a Staring Contest to a Goldfish | Chasing an Escaping Ice Cube | Trying to Pick Up a Wet Bar of Soap |
    Scoring a Goal in Your Own Net | Faking a Victory Lap | Racing a Wind-Up Toy | Giving a Pep Talk to a Houseplant | A Hula Hoop That Keeps Falling | Juggling While Seated | Dancing With a Broom | Jumping Rope With a Garden Hose | Skating in Your Socks | Balancing a Book on Your Head |
    A Squeak Toy in a Quiet Library | A Movie Villain With a Squeaky Voice | A Mime Stuck in a Revolving Door | A Magician Who Can't Find the Rabbit | A Clown Who's Afraid of Balloons | A Ventriloquist Arguing With the Dummy | A Juggler With One Ball | A Puppeteer Tangled in Strings | A Stand-Up Set in a Sleeping Train Car | A Bell Ringer With Stage Fright |
    Pretending to Be a Mannequin | An Argument With Your Reflection | Holding up Two Ends of a Broken Pencil | Practicing a Wave in the Mirror | Pretending a Banana Is a Telephone | Taking a Family Portrait With a Stuffed Bear | A Selfie With Your Thumb Covering the Camera | Using a TV Remote as a Microphone | Peeking Through a Paper Towel Tube | Playing a Doorstop Like an Instrument |
    A Dog Barking at Its Reflection | A Cat Surprised by Its Own Tail | A Duck Chasing a Toy Boat | A Squirrel Trying to Carry a Whole Bagel | A Parrot Copying a Doorbell | A Goat Standing on a Car Roof | A Hamster Running on the Outside of Its Wheel | A Turtle Stuck on Its Back | Two Pigeons Fighting Over a Crumb | A Crow Stealing a Sandwich |
    Apologizing to a Coat Rack | Using a Banana as a Bookmark | A Pillow That Keeps Sliding Off the Chair | Playing Musical Chairs Without Music | A Confetti Cannon That Won't Go Off | A Balloon That Won't Stop Squeaking | Trying to Tiptoe in Tap Shoes | A Dance Battle in a Waiting Room | Eating Corn on the Cob Like a Typewriter | Wearing a Traffic Cone as a Hat
  `),
  genius: phrases(`
    Deadpan Delivery | An Accidental Double Entendre | A Callback to a Joke Nobody Heard | Breaking the Fourth Wall at a Job Interview | Upstaging the Lead With a Sneeze | Committing to the Bit at a Serious Meeting | A Dramatic Pause Interrupted by a Hiccup | Telling the Punchline Before the Joke | A Heckler Who Finishes the Comedian's Joke | An Encore for a Sound Check |
    An Opera Singer Trying to Whisper | An Orchestra Tuning to a Car Horn | A Drumroll for an Overdue Library Book | A Fanfare for Finding the Remote | A Choir Trying to Sing Around a Yawn | An Accordion Solo in an Elevator | A Cymbal Crash in a Lullaby | A DJ Playing the Hold Music | A Conductor Trying to Stop a Runaway Metronome | A Music Lesson Delivered in Morse Code |
    A Town Crier Announcing a Typo | A Royal Decree About Leftover Pizza | A Courtroom Sketch of an Argument Over the Thermostat | A Judge Mediating a Thumb-Wrestling Dispute | A Mock Trial for a Missing Cookie | A Diplomat Negotiating Over the Last Donut | A Concession Speech After Losing Musical Chairs | A Press Conference About a Missing Sock | A Filibuster About Whether Cereal Is Soup | A State of the Union Address for a Houseplant |
    A Sports Commentator Narrating a Dishwasher Load | A Photo Finish at a Snail Race | A Referee Reviewing a Rock Paper Scissors Replay | A Marathon Runner Held Up by a Shoelace | A Relay Race With a Baguette Baton | A World Record Attempt for Standing Still | An Olympic Medal Ceremony for Napping | An Instant Replay of a Dropped Spoon | The National Anthem at a Table Tennis Final | A Slow-Motion Charge Toward a Closing Elevator |
    A Nature Documentary About Office Snacks | A Wildlife Photographer Stalked by a Squirrel | A Paleontologist Uncovering a Lost Retainer | A Museum Label for a Half-Eaten Sandwich | An Archaeological Dig in a Junk Drawer | A Librarian Shushing a Thunderstorm | A Meteorologist Reporting from a Bouncy Castle | A Weather Map Made of Refrigerator Magnets | A Volcano Model That Won't Erupt at the Science Fair | A Guest Lecturer Who Can't Escape the Title Slide |
    A Robot Failing a CAPTCHA | A Chatbot Taking a Figure of Speech Literally | A Fortune Cookie Giving Tech Support | An Elevator Voice Announcing the Wrong Floor | A Talking Scale Demanding a Tip | A Smart Fridge Judging Your Midnight Snack | A Navigation App Rerouting Through the Living Room | A Video Call Filter That Won't Turn Off | An Autocorrect That Changes the Wedding Vows | A Typo in a Tattoo Sketch |
    A Body Double Who Looks Nothing Like the Star | A Stunt Double Afraid of a Stepladder | A News Anchor Reading the Grocery List | A Silent Film Chase Through a Library | A Makeup Tutorial Done in the Dark | A Disaster Movie About a Leaky Water Bottle | A Superhero's Origin Story at the Laundromat | A Villain's Speech Interrupted by a Delivery Driver | A Plot Twist Revealed by the Subtitles | An Unreliable Narrator With a Bad Memory |
    A Billboard Apologizing for Its Own Spelling | An Infomercial for a Bottomless Cup | An Auctioneer Selling an Empty Box | A Travel Guide to the Bottom of a Couch | A Taxidermist Stuffing a Teddy Bear | A Silent Auction for a Loud Alarm Clock | A Sales Pitch for a Waterproof Teabag | An Appraiser Valuing Macaroni Art | A Fashion Show for Unclaimed Laundry | A Food Critic Reviewing Play-Dough |
    A Pet Rock's Midlife Crisis | A Hamster Inspecting a Treadmill Warranty | A Goldfish Meeting Its Pet Sitter | A Pigeon Attending a Picnic as an Uninvited Guest | A Sheepdog Herding Office Chairs | A Penguin Trying to Walk Up an Escalator | A Goose Acting as a Crossing Guard | An Owl Falling Asleep on the Night Shift | A Tortoise Late for Its Own Parade | A Chameleon Trying to Blend In With Plaid |
    A Trust Fall With a Beanbag Chair | A Venn Diagram About Forgetting Names | A Flowchart for Choosing a Pizza Topping | A Safety Demonstration for a Paper Airplane | A Motivational Poster About Procrastination | A Retirement Party for a Worn-Out Pencil | A Eulogy for a Melted Ice Cube | A Formal Apology to an Unmade Bed | A Workplace Orientation for a Paper Clip | A Focus Group Debating the Sound of a Squeaky Door
  `),
} satisfies Record<Difficulty, string[]>;
