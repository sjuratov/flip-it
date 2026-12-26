import type { Difficulty } from '../types';

const phrases = (text: string): string[] => text.trim().split(/\s*\|\s*/);

export const vehiclesPhrases = {
  family: phrases(`
    Fire Engine | Ambulance | Police Car | School Bus | Taxi | Pickup Truck | Dump Truck | Garbage Truck | Tow Truck | Cement Mixer Truck |
    Ice Cream Truck | Food Truck | Delivery Van | Moving Truck | Car Carrier Truck | Snowplow | Forklift | Bulldozer | Excavator | Road Roller |
    Farm Tractor | Combine Harvester | Golf Cart | Go-Kart | Bumper Car | Monster Truck | Dragster | Limousine | Convertible | Station Wagon |
    Minivan | Hatchback | Sedan | Coupe | Motorhome | Double-Decker Bus | Motorcycle | Motor Scooter | Dirt Bike | Quad Bike |
    Tricycle | Unicycle | Tandem Bicycle | BMX Bike | Mountain Bike | Kick Scooter | Wheelchair | Mobility Scooter | Minibus | Hearse |
    Covered Wagon | Chariot | Horse-Drawn Carriage | Toboggan | Soapbox Racer | Honda Civic | Dodge Charger | Toyota Corolla | Volkswagen Bus | Tesla Cybertruck |
    Steam Locomotive | Freight Train | Bullet Train | Subway Train | Streetcar | Monorail | Boxcar | Caboose | Tank Car | Hopper Car |
    Space Shuttle | Biplane | Glider | Seaplane | Cargo Plane | Hang Glider | Blimp | Private Jet | Crop Duster | Airbus A380 |
    Rowboat | Sailboat | Kayak | Lifeboat | Tugboat | Container Ship | Oil Tanker | Airboat | Hovercraft | Pontoon Boat |
    Volkswagen Beetle | Mini Cooper | Ford Mustang | Chevrolet Corvette | Lamborghini Countach | Porsche 911 | Jeep Wrangler | Tesla Model 3 | Boeing 747 | Speedboat
  `),
  'brain-burn': phrases(`
    Articulated Bus | Trolleybus | Prison Transport Van | Street Sweeper | Grapple Truck | Aircraft Catering Truck | Airport Pushback Tug | Mobile Command Vehicle | Fuel Bowser | Straddle Carrier |
    Skid-Steer Loader | Backhoe Loader | Motor Grader | Asphalt Paver | Tracked Dumper | Off-Highway Haul Truck | Forwarder | Feller Buncher | Concrete Pump Truck | Cherry Picker |
    Cycle Rickshaw | Tuk-Tuk | Jeepney | Surrey Carriage | Hansom Cab | Stagecoach | Penny-Farthing | Touring Bicycle | Balance Bike | Can-Am Spyder |
    Trials Motorcycle | Speedway Motorcycle | Snowcat | Sand Rail | Trophy Truck | Sprint Car | Stock Car | Le Mans Prototype | Formula Ford | Rallycross Supercar |
    Grand Tourer | Toyota MR2 | Microcar | Land Rover Defender | Mercedes-Benz Unimog | Mazda MX-5 Miata | Subaru Impreza WRX | Toyota Prius | Audi Quattro | Ford Bronco |
    EMD F7 Locomotive | Diesel Multiple Unit | Maintenance-of-Way Speeder | Autorack | Dining Car | Rotary Snowplow Train | Rail Ambulance | Track Geometry Car | Battery Locomotive | Railroad Switcher |
    Autogyro | Tiltrotor | Ultralight Aircraft | Powered Parachute | Ground-Effect Vehicle | Pitts Special | Aerial Tanker | Piper J-3 Cub | Solar Impulse 2 | Grumman Goose |
    Concorde | Boeing 787 Dreamliner | Airbus Beluga | Antonov An-225 Mriya | Cessna 172 | de Havilland Canada Beaver | Douglas DC-3 | Sikorsky Skycrane | Bell JetRanger | Learjet 35 |
    Hydrofoil | Catamaran | Trimaran | Coracle | Pirogue | Sampan | Brigantine | Proa | Felucca | Chinese Junk |
    Lightship | Cable-Laying Ship | Crane Barge | Pilot Boat | Dredger | Hospital Ship | Fireboat | Whaling Ship | Bathyscaphe | ROV Jason
  `),
  genius: phrases(`
    Citroën 2CV | Messerschmitt KR200 | Peel P50 | BMW Isetta | Fiat Multipla | Saab Sonett | Autozam AZ-1 | Honda S800 | Datsun 240Z | Matra Bagheera |
    Tatra 77 | Panhard Dyna Z | Cord 810 | Tucker 48 | Stutz Bearcat | Jensen Interceptor | Iso Grifo | Facel Vega HK500 | De Tomaso Pantera | Reliant Scimitar |
    Nash Metropolitan | AMC Gremlin | Studebaker Avanti | Buick Riviera | Oldsmobile Toronado | Hudson Hornet | Plymouth Superbird | Dodge Viper | Chrysler Turbine Car | Chevrolet Corvair |
    Moulton Bicycle | Handcycle | Velomobile | Michaux Velocipede | Krauser Domani | Sentinel DG4 Steam Wagon | Quadracycle | Rokon Trail-Breaker | Stanhope Gig | Phaeton Carriage |
    Beyer-Garratt Locomotive | Shay Locomotive | Heisler Locomotive | Climax Locomotive | Fairlie Locomotive | NZR H Class | Budd Rail Diesel Car | Schienenzeppelin | Aerotrain | Wuppertal GTW 72 |
    EMD DDA40X | Union Pacific Big Boy | British Rail Class 55 Deltic | LNER Mallard | SNCF CC 7100 | D&RGW Galloping Goose | Talgo Pendular | Stadler Flirt | Swiss Rhaetian Crocodile | Big Wind Firefighting Vehicle |
    Convair 880 | Bristol Brabazon | Vickers Viscount | Sud Aviation Caravelle | Hawker Siddeley Trident | Lockheed L-1011 TriStar | Boeing 377 Stratocruiser | Fokker F27 Friendship | Handley Page Herald | Ilyushin Il-62 |
    Saunders-Roe Princess | Dornier Do X | Caproni Ca.60 | Hughes H-4 Hercules | Rutan Voyager | MacCready Gossamer Albatross | Mil V-12 | Kaman K-MAX | Sikorsky S-38 | Avro Anson |
    Bireme | Cog | Carrack | Caravel | Galleass | Fluyt | Xebec | Pinky Schooner | Bugeye | Thames Sailing Barge |
    Mackinaw Boat | Kon-Tiki Raft | Caballito de Totora | Skerry Cruiser | Thames Waterman's Wherry | Norfolk Keel | Chesapeake Bay Deadrise | Shetland Sixareen | Deep Submergence Vehicle Alvin | R/V Knorr
  `),
} satisfies Record<Difficulty, string[]>;

export const sayingsIdiomsPhrases = {
  family: phrases(`
    It's Raining Cats and Dogs | Break a Leg | Spill the Beans | A Piece of Cake | Hold Your Horses | Hit the Hay | The Early Bird Catches the Worm | When Pigs Fly | Bite Your Tongue | Let Sleeping Dogs Lie |
    Don't Count Your Chickens Before They Hatch | A Penny for Your Thoughts | Cool as a Cucumber | Don't Cry Over Spilled Milk | The Apple Doesn't Fall Far from the Tree | Kill Two Birds with One Stone | Barking Up the Wrong Tree | Take It with a Grain of Salt | A Fish Out of Water | Don't Put All Your Eggs in One Basket |
    Bite Off More Than You Can Chew | The Best of Both Worlds | Get Cold Feet | Put Your Foot in Your Mouth | Go the Extra Mile | Give Someone the Cold Shoulder | A Dime a Dozen | On Cloud Nine | Back to the Drawing Board | Cost an Arm and a Leg |
    A Needle in a Haystack | Get Out of Hand | Close but No Cigar | A Blessing in Disguise | Add Fuel to the Fire | The Tables Have Turned | Under the Weather | Better Late Than Never | Easier Said Than Done | The Last Straw |
    Jump the Gun | A Wild-Goose Chase | Out of the Blue | Bed of Roses | Turn Over a New Leaf | Miss the Boat | Have a Ball | In Hot Water | See Eye to Eye | Cut Corners |
    All Ears | Keep Your Fingers Crossed | The Grass Is Always Greener on the Other Side | Every Cloud Has a Silver Lining | Actions Speak Louder Than Words | Look Before You Leap | Practice Makes Perfect | Two Wrongs Don't Make a Right | Slow and Steady Wins the Race | Honesty Is the Best Policy |
    Think Outside the Box | Give It a Shot | Hang in There | That's the Way the Cookie Crumbles | Once in a Blue Moon | On Thin Ice | Put a Sock in It | On the Same Page | Pull Someone's Leg | Read Between the Lines |
    Take the Cake | On the Fence | In a Nutshell | A Wolf in Sheep's Clothing | Don't Judge a Book by Its Cover | No Use Beating a Dead Horse | Stick Out Like a Sore Thumb | Get a Taste of Your Own Medicine | Like Two Peas in a Pod | Give Someone a Hand |
    Have a Sweet Tooth | A Heart of Gold | Keep an Eye On It | Draw the Line | Through Thick and Thin | Time Flies When You're Having Fun | At the Drop of a Hat | Get Your Ducks in a Row | Make Yourself at Home | Break the Ice |
    Two Heads Are Better Than One | Under Your Nose | A Drop in the Bucket | The Ball Is in Your Court | Pull the Plug | Take a Hike | Get Your Act Together | A Bad Apple Spoils the Bunch | Laughter Is the Best Medicine | Home Is Where the Heart Is
  `),
  'brain-burn': phrases(`
    Put the Cart Before the Horse | Don't Look a Gift Horse in the Mouth | Between a Rock and a Hard Place | The Bigger They Are, the Harder They Fall | The Road to Hell Is Paved with Good Intentions | Don't Bite the Hand That Feeds You | All Bark and No Bite | Speak of the Devil | You Can Lead a Horse to Water, but You Can't Make It Drink | A Leopard Can't Change Its Spots |
    Fall Between Two Stools | A Feather in Your Cap | Bite the Bullet | Fly by the Seat of Your Pants | Burn the Candle at Both Ends | Run Around in Circles | Come Out of the Woodwork | Have an Axe to Grind | Cross That Bridge When You Come to It | Burn Your Bridges |
    Cut Off Your Nose to Spite Your Face | Throw Caution to the Wind | Keep Your Powder Dry | Put That in Your Pipe and Smoke It | Carry a Torch for Someone | Wear Your Heart on Your Sleeve | The Writing Is on the Wall | Well Begun Is Half Done | Don't Throw the Baby Out with the Bathwater | Throw Your Hat into the Ring |
    Not Hold a Candle to Someone | Rob Peter to Pay Paul | Make a Mountain Out of a Molehill | Have Bigger Fish to Fry | Get Off Your High Horse | Set the Cat Among the Pigeons | Be the Cat's Whiskers | Bell the Cat | Rain on Someone's Parade | A Cat May Look at a King |
    Put Paid to Something | Get a Word in Edgeways | Eat Crow | Eat Your Heart Out | Chew the Fat | Take the Wind Out of Someone's Sails | Have Your Work Cut Out for You | Rob the Cradle | Go to Seed | With Flying Colors |
    A Baker's Dozen | Rolling in the Aisles | Rest on Your Laurels | In the Bag | Hold the Fort | By the Skin of Your Teeth | Out of the Frying Pan and into the Fire | Beat Around the Bush | Take a Leaf Out of Someone's Book | Know Which Side Your Bread Is Buttered On |
    Chase Rainbows | A Shot Across the Bow | Under a Cloud | Come to Light | Bury the Hatchet | Air Your Dirty Laundry | Feather Your Own Nest | A Flash in the Pan | A Stick in the Mud | Let the Dust Settle |
    Over a Barrel | One Good Turn Deserves Another | As Keen as Mustard | As Pleased as Punch | Pass the Buck | Jack of All Trades, Master of None | A Square Peg in a Round Hole | The Thin End of the Wedge | A Little Bird Told Me | Keep the Wolf from the Door |
    Give Someone Short Shrift | Rule the Roost | Been Through the Mill | A Fly in the Ointment | Have a Finger in Every Pie | Change Horses in Midstream | Too Many Cooks Spoil the Broth | In for a Penny, in for a Pound | Not for All the Tea in China | Give Someone an Inch and They'll Take a Mile |
    A Bird in the Hand Is Worth Two in the Bush | Absence Makes the Heart Grow Fonder | A Watched Pot Never Boils | There's No Accounting for Taste | Don't Lock the Stable Door After the Horse Has Bolted | It Never Rains but It Pours | Make Hay While the Sun Shines | Necessity Is the Mother of Invention | A Stitch in Time Saves Nine | A Rolling Stone Gathers No Moss
  `),
  genius: phrases(`
    Set Your Cap at Someone | Have a Bee in Your Bonnet | All My Eye and Betty Martin | Bob's Your Uncle | On Your Beam Ends | Take the King's Shilling | Throw a Sprat to Catch a Mackerel | On the Never-Never | Make Bricks Without Straw | By Hook or by Crook |
    Talk Through Your Hat | Not Know Beans About It | Carry Coals to Newcastle | Catch a Tartar | Eat Humble Pie | Grist to the Mill | Hoist with Your Own Petard | Fine Words Butter No Parsnips | A Face Like a Wet Weekend | Go for a Burton |
    Lie Doggo | Cast Pearls Before Swine | To the Manner Born | Cut the Gordian Knot | Go to Canossa | In the Box Seat | Dine with Duke Humphrey | Hobson's Choice | On Carey Street | Fish in Troubled Waters |
    Cry Stinking Fish | Set the Thames on Fire | Send Someone to Coventry | It Is Greek to Me | From Dan to Beersheba | From Pillar to Post | Swing the Lead | All Sir Garnet | All Lombard Street to a China Orange | Not Care a Row of Pins |
    Cut a Dash | Blot Your Copybook | Gild the Lily | Break a Butterfly upon a Wheel | Play Old Harry | Cool Your Heels | Ride Shank's Mare | Spoil the Ship for a Ha'p'orth of Tar | A Fine Kettle of Fish | At Sixes and Sevens |
    Every Jack Has His Jill | You Can't Make a Silk Purse Out of a Sow's Ear | You Can't Get Blood Out of a Stone | Needs Must When the Devil Drives | Even a Worm Will Turn | There's Many a Slip 'Twixt the Cup and the Lip | Softly, Softly, Catchee Monkey | If Wishes Were Horses, Beggars Would Ride | Who Sups with the Devil Should Have a Long Spoon | The Devil Finds Work for Idle Hands |
    Cut Your Coat According to Your Cloth | You Cannot Whistle and Eat Meal | The Proof of the Pudding Is in the Eating | There's Nowt So Queer as Folk | A Cobbler Should Stick to His Last | Marry in Haste, Repent at Leisure | Handsome Is as Handsome Does | What Is Bred in the Bone Will Come Out in the Flesh | Least Said, Soonest Mended | Take the Rough with the Smooth |
    The King Can Do No Wrong | Many a True Word Is Spoken in Jest | Give a Dog a Bad Name and Hang Him | The Devil Looks After His Own | A Fool and His Money Are Soon Parted | Little Pitchers Have Big Ears | Keep Your Hair On | A Green Yule Makes a Fat Churchyard | Misery Makes Strange Bedfellows | A Poor Workman Blames His Tools |
    One Swallow Does Not Make a Summer | A Stern Chase Is a Long Chase | Still Waters Run Deep | A New Broom Sweeps Clean | As the Bell Clinks, So the Fool Thinks | Empty Vessels Make the Most Noise | There's No Coming to Heaven in a Featherbed | The Burnt Child Dreads the Fire | Old Sins Cast Long Shadows | The Mills of God Grind Slowly |
    Put a Beggar on Horseback and He'll Ride to the Devil | The Shoemaker's Children Go Barefoot | Don't Meet Trouble Halfway | An Iron Fist in a Velvet Glove | As Drunk as a Lord | A Man Is Known by the Company He Keeps | On the Qui Vive | Fine Feathers Make Fine Birds | A Nod's as Good as a Wink to a Blind Horse | Set a Thief to Catch a Thief
  `),
} satisfies Record<Difficulty, string[]>;
