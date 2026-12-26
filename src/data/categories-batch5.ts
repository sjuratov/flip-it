import type { Difficulty } from '../types';

const phrases = (text: string): string[] => text.trim().split(/\s*\|\s*/);

export const inventionsTechnologyPhrases = {
  family: phrases(`
    Light Bulb | Telephone | Television | Radio | Telegraph | Typewriter | Printing Press | Photocopier | Fax Machine | Cash Register |
    Vacuum Cleaner | Washing Machine | Dishwasher | Microwave Oven | Refrigerator | Electric Fan | Air Conditioner | Curling Iron | Clothes Iron | Sewing Machine |
    Zipper | Safety Pin | Three-Hole Punch | Spiral Binding | Binder Clip | Glue Stick | Push Pin | Mechanical Pencil | Ballpoint Pen | Correction Tape |
    Lantern | Headlamp | Doorbell | Carbon Monoxide Detector | Fire Extinguisher | Burglar Alarm | Digital Thermostat | Garage Door Opener | Intercom | Keycard |
    Sundial | Hourglass | Stopwatch | Pendulum Clock | Wristwatch | Kitchen Timer | Egg Beater | Electric Kettle | Rice Cooker | Bread Maker |
    Camera Flash | Tripod | Selfie Stick | Webcam | Projector | Motion Sensor | Record Player | Earbuds | Public Address System | Loudspeaker |
    Laptop | Tablet Computer | Desktop Computer | Computer Mouse | Computer Keyboard | Touchscreen | Video Call | External Hard Drive | USB Drive | Wireless Charger |
    Water Fountain | Waste Compactor | Water Wheel | Steam Engine | Hydraulic Lift | Escalator | Electric Generator | Rechargeable Battery | Multimeter | Power Strip |
    Compass | Periscope | Kaleidoscope | Spirit Level | Tape Measure | Barcode Scanner | Label Maker | Shredder | Document Scanner | Pedometer |
    Hearing Aid | Cochlear Implant | Artificial Pacemaker | Contact Lenses | Electric Toothbrush | Digital Scale | Metal Detector | Coin Dispenser | Ticket Machine | Hand Dryer
  `),
  'brain-burn': phrases(`
    Abacus | Slide Rule | Jacquard Loom | Spinning Jenny | Cotton Gin | Spinning Mule | Water Frame | Linotype Machine | Punch Card | Difference Engine |
    Dictation Machine | Microfiche | Cassette Tape | Compact Disc | Floppy Disk | Videocassette | Film Reel | Overhead Projector | Magic Lantern | Zoetrope |
    Ribbon Cable | Coaxial Cable | Satellite Dish | Radio Antenna | Crystal Radio | Walkie-Talkie | Vacuum Tube | Transistor | Integrated Circuit | Circuit Breaker |
    Thermocouple | Piezoelectric Buzzer | Electromagnet | Stepper Motor | Rotary Encoder | Photoresistor | Potentiometer | Rheostat | Reed Switch | Soldering Iron |
    Motherboard | Heat Sink | Graphics Processor | Network Switch | Solid-State Drive | Ethernet Port | Power Supply Unit | Trackball | Stylus Pen | Capacitive Touchpad |
    QR Code | Digital Signature | File Compression | Voice Recognition | Screen Reader | Optical Character Recognition | Speech Synthesizer | Fingerprint Sensor | Graphics Tablet | Password Manager |
    Computer-Aided Design | 3D Printer | Robotic Arm | Laser Level | Servo Motor | Linear Actuator | Infrared Thermometer | Thermal Camera | Night Vision Goggles | Geiger Counter |
    Artificial Heart Valve | Dialysis Machine | Pulse Oximeter | Insulin Pump | Nebulizer | Blood Glucose Meter | Electrocardiograph | Portable Defibrillator | Prosthetic Hand | Endoscope |
    Water Purifier | Reverse Osmosis | Pressure Regulator | Hydraulic Ram | Heat Pump | Centrifugal Pump | Induction Cooktop | Immersion Heater | Ultrasonic Cleaner | Arc Welder |
    Lithium-Ion Battery | Nickel-Cadmium Battery | Supercapacitor | Fuel Cell | Lightning Rod | Tesla Coil | Electric Meter | Junction Box | Ground-Fault Circuit Interrupter | Voltage Stabilizer
  `),
  genius: phrases(`
    Antikythera Mechanism | Pascaline | Curta Calculator | Hollerith Tabulator | Arithmometer | Stepped Reckoner | Tide-Predicting Machine | Mechanical Integrator | Punched Tape Reader | Magnetostrictive Delay Line |
    Gallium Nitride Transistor | Junction Field-Effect Transistor | Tunnel Diode | Photomultiplier Tube | Wheatstone Bridge | Schmitt Trigger | Phase-Locked Loop | Transimpedance Amplifier | Ring Oscillator | Current Mirror |
    Charge-Coupled Device | Digital Micromirror Device | Electron Multiplier | Grating Spectrometer | Acousto-Optic Modulator | Fabry–Pérot Interferometer | Fresnel Zone Plate | Photonic Crystal Fiber | Bragg Reflector | Electrochromic Glass |
    Fluxgate Magnetometer | Atomic Force Microscope | Scanning Tunneling Microscope | Quadrupole Mass Filter | Time-of-Flight Mass Spectrometer | Superconducting Quantum Interference Device | Helium Leak Detector | Wiechert Seismograph | Doppler Flowmeter | Hot-Wire Anemometer |
    Frequency-Division Multiplexing | Waveguide Circulator | Cassegrain Antenna | Yagi–Uda Antenna | Cavity Magnetron | Klystron Amplifier | Slotted Waveguide | Avalanche Photodiode | Phase-Change Memory | Magnetoresistive Memory |
    Content-Addressable Memory | Systolic Array | Field-Programmable Gate Array | Graphics Rasterizer | Ternary Logic | Tomasulo Algorithm | Hamming Code | Reed–Solomon Code | Burrows–Wheeler Transform | Bloom Filter |
    Fused Deposition Modeling | Selective Laser Sintering | Electron Beam Lithography | Atomic Layer Deposition | Chemical Vapor Deposition | Wire Electrical Discharge Machining | Abrasive Waterjet Cutting | Hot Isostatic Pressing | Direct Ink Writing | Powder Metallurgy |
    Peltier Cooler | Thermionic Converter | Stirling Cryocooler | Regenerative Heat Exchanger | Sorption Refrigerator | Vortex Tube | Thermoacoustic Engine | Capillary Heat Pipe | Electrostatic Precipitator | Penning Trap |
    Francis Turbine | Pelton Wheel | Savonius Rotor | Trompe Air Compressor | Archimedes’ Screw | Strain Wave Gearing | Geneva Drive | Cycloidal Drive | Flexure Bearing | Magnetic Coupling |
    Cryogenic Electron Tomography | Optical Coherence Tomography | Transcranial Magnetic Stimulation | Deep Brain Stimulator | Magnetoencephalography | Aerogel Insulation | Self-Healing Concrete | Electrospinning | Shape-Memory Alloy | Holographic Data Storage
  `),
} satisfies Record<Difficulty, string[]>;

export const artArtistsPhrases = {
  family: phrases(`
    Mona Lisa | The Starry Night | The Scream | Girl with a Pearl Earring | The Thinker | American Gothic | The Last Supper | The Great Wave off Kanagawa | The Night Watch | The Kiss |
    Guernica | The Persistence of Memory | The Birth of Venus | The Creation of Adam | Water Lilies | The Gleaners | The Hay Wain | The Blue Boy | The Son of Man | The School of Athens |
    Self-Portrait | Still Life | Landscape Painting | Portrait Painting | Cave Painting | Splatter Painting | Face Painting | Sidewalk Chalk Art | Chalk Pastel | Charcoal Sketch |
    Oil Paint | Watercolor | Acrylic Paint | Paint Pen | Colored Pencil | Wax Crayon | Felt-Tip Marker | Drawing Ink | Paint Palette | Palette Knife |
    Easel | Sketchbook | Stretched Canvas | Picture Frame | Art Smock | Paint Roller | Color Wheel | Primary Colors | Complementary Colors | Warm Colors |
    Clay Sculpture | Marble Statue | Bronze Bust | Ice Sculpture | Sand Sculpture | Wire Sculpture | Wood Carving | Stone Carving | Soap Carving | Papier-Mâché |
    Mosaic | Stained Glass | Ceramic Tile | Pottery Wheel | Kiln | Clay Slip | Ceramic Glaze | Terracotta | Porcelain | Earthenware |
    Collage | Paper Cutting | Paper Quilling | Screen Printing | Rubber Stamping | Leaf Printing | Block Printing | Chalk Rubbing | Stencil | Spray Paint |
    Public Mural | Street Art | Art Gallery | Art Exhibit | Sculpture Garden | Art Critic | Private Collection | Art Auction | Museum Label | Gallery Opening |
    Abstract Art | Optical Illusion | Perspective Drawing | Line Drawing | Cartoon Drawing | Dot Painting | Shadow Art | Silhouette | Color Gradient | Shading
  `),
  'brain-burn': phrases(`
    Impressionism | Pointillism | Cubism | Fauvism | Futurism | Pop Art | Surrealism | Dada | Art Nouveau | Art Deco |
    Abstract Expressionism | Social Realism | Pre-Raphaelite Brotherhood | Hudson River School | Romanticism | Neoclassicism | Symbolism | Rococo | Bauhaus | Arts and Crafts Movement |
    Blind Contour Drawing | Negative Space | Aerial Perspective | Foreshortening | Vanishing Point | Figure Drawing | Gesture Drawing | Cross-Hatching | Trompe-l’Œil | Camera Obscura |
    Encaustic Painting | Fresco | Gouache | Ink Wash Painting | Egg Tempera | Grisaille | Gesso | Glazing Medium | Drybrush | Impasto |
    Woodcut | Linocut | Etching | Lithography | Aquatint | Monotype | Elevation Drawing | Cyanotype | Collotype | Wood Engraving |
    Lost-Wax Casting | Hammered Relief | Patina | High Relief | Kinetic Sculpture | Sound Sculpture | Assemblage | Found Object Art | Land Art | Installation Art |
    Nighthawks | Christina’s World | A Sunday on La Grande Jatte | The Sleeping Gypsy | Las Meninas | The Arnolfini Portrait | Liberty Leading the People | Whistler’s Mother | The Garden of Earthly Delights | Washington Crossing the Delaware |
    The Swing | A Bar at the Folies-Bergère | The Raft of the Medusa | The Third of May 1808 | The Milkmaid | The Fighting Temeraire | The Calling of Saint Matthew | The Death of Marat | The Ambassadors | The Gross Clinic |
    Winslow Homer | Mary Cassatt | Berthe Morisot | Camille Pissarro | Alfred Sisley | Juan Gris | George Bellows | Édouard Vuillard | Rosa Bonheur | Gustave Caillebotte |
    Ukiyo-e | Miniature Painting | Triptych | Altarpiece | Diptych | Tapestry | Cloisonné | Intarsia | Decorative Border | Illuminated Manuscript
  `),
  genius: phrases(`
    Tonalism | Postminimalism | Orphism | Vorticism | Rayonism | Suprematism | Precisionism | Purism | Cloisonnism | Synthetism |
    Les Nabis | De Stijl | Der Blaue Reiter | Die Brücke | Ashcan School | Barbizon School | Vienna Secession | Group of Seven | Gutai Art Association | Nul Group |
    Verdaccio | Cangiante | Unione | Sfumato | Chiaroscuro | Tenebrism | Pentimento | Pouncing | Scumbling | Frottage |
    Mezzotint | Drypoint | Cliché-Verre | Chine Collé | Pochoir | Sugar-Lift Aquatint | Spit Bite Etching | Carborundum Printmaking | Japanese Woodblock Registration | Gum Bichromate Print |
    Nerikomi | Mishima Inlay | Sgraffito | Terra Sigillata | Pâte de Verre | Porcelain Lithophane | Jasperware | Egyptian Faience | Maiolica | Raku Firing |
    Anamorphosis | Simultaneous Contrast | Golden Section | Counterchange | Notan | Colophon | Predella | Cartellino | Artist’s Proof | Remarque |
    The Burial at Ornans | The Stone Breakers | The Oath of the Horatii | The Intervention of the Sabine Women | The Entombment of Christ by Pontormo | The Tempest by Giorgione | The Ghent Altarpiece | The Isenheim Altarpiece | The Portinari Altarpiece | The Wilton Diptych |
    The Flagellation of Christ by Piero della Francesca | The Martyrdom of Saint Matthew | Judith and Her Maidservant | The Supper at Emmaus | The Fountain of the Four Rivers | The Ecstasy of Saint Teresa | The Bronze Horseman | The Winged Victory of Samothrace | The Burghers of Calais | Bird in Space |
    Lavinia Fontana | Sofonisba Anguissola | Judith Leyster | Rachel Ruysch | Angelica Kauffman | Elisabetta Sirani | Rosalba Carriera | Barkley L. Hendricks | Augusta Savage | Meta Vaux Warrick Fuller |
    Élisabeth Vigée Le Brun | Gwen John | Hilma af Klint | Gabriele Münter | Natalia Goncharova | Sophie Taeuber-Arp | Sonia Delaunay | Wifredo Lam | Remedios Varo | Tarsila do Amaral
  `),
} satisfies Record<Difficulty, string[]>;

export const fashionStylePhrases = {
  family: phrases(`
    T-Shirt | Tank Top | Polo Shirt | Sweatshirt | Hoodie | Cardigan | Turtleneck | Flannel Shirt | Blouse | Vest |
    Jeans | Sweatpants | Chinos | Leggings | Cargo Pants | Bell-Bottoms | Denim Shorts | Board Shorts | Overalls | Bermuda Shorts |
    Miniskirt | Pencil Skirt | Wrap Dress | Sundress | Ball Gown | Wedding Dress | Cocktail Dress | Shirt Dress | Sweater Dress | Jumpsuit |
    Denim Jacket | Leather Jacket | Windbreaker | Poncho | Trench Coat | Puffer Jacket | Parka | Peacoat | Blazer | Tuxedo |
    Sneakers | Sandals | Flip-Flops | High Heels | Ballet Flats | Loafers | Ankle Boots | Cowboy Boots | Rain Boots | Platform Shoes |
    Baseball Cap | Beanie | Fedora | Beret | Top Hat | Bucket Hat | Sun Hat | Cowboy Hat | Visor | Bonnet |
    Fingerless Gloves | Hair Clip | Headband | Scrunchie | Bow Tie | Necktie | Pocket Square | Suspenders | Belt Buckle | Silk Scarf |
    Hoop Earrings | Stud Earrings | Charm Bracelet | Anklet | Brooch | Signet Ring | Pendant Necklace | Pearl Necklace | Cufflinks | Toe Ring |
    Tote Bag | Handbag | Clutch Bag | Messenger Bag | Fanny Pack | Drawstring Bag | Card Wallet | Coin Purse | Garment Bag | Crossbody Bag |
    Polka Dots | Pinstripes | Plaid | Checkerboard Pattern | Leopard Print | Floral Print | Paisley | Tie-Dye | Camouflage Print | Color Blocking
  `),
  'brain-burn': phrases(`
    A-Line Skirt | Circle Skirt | Godet Skirt | Pleated Skirt | Peplum Top | Slip Dress | Shift Dress | Sheath Dress | Empire Waist | Drop Waist |
    Mandarin Collar | Peter Pan Collar | Wing Collar | Shawl Collar | Notched Lapel | Peak Lapel | Tuxedo Stripe | French Cuff | Barrel Cuff | Gauntlet Button |
    Raglan Sleeve | Batwing Sleeve | Bishop Sleeve | Puff Sleeve | Bell Sleeve | Cap Sleeve | Flutter Sleeve | Cold-Shoulder Sleeve | Boat Neck | Sweetheart Neckline |
    Oxford Shoes | Derby Shoes | Chelsea Boots | Chukka Boots | Espadrilles | Wedge Heels | Kitten Heels | Slingbacks | Mary Janes | Monk Strap |
    Fascinator | Pillbox Hat | Cloche Hat | Pork Pie Hat | Flat Cap | Boater Hat | Balaclava | Snood | Cummerbund | Bolo Tie |
    Houndstooth | Herringbone | Madras Plaid | Windowpane Check | Gingham | Argyle | Breton Stripe | Glen Check | Toile de Jouy | Ikat |
    Chiffon | Organza | Taffeta | Seersucker | Terrycloth | Velvet | Satin | Bouclé | Chambray | Moleskin |
    Princess Seam | French Seam | Topstitching | Facing | Interfacing | Seam Allowance | Bias Tape | Bust Dart | Shirring | Smocking |
    Double-Breasted Jacket | Nehru Jacket | Duffle Coat | Safari Jacket | Varsity Jacket | Harrington Jacket | Frock Coat | Smoking Jacket | Morning Coat | Tailcoat |
    Capsule Wardrobe | Streetwear | Preppy Style | Mod Fashion | Punk Fashion | Grunge Fashion | Haute Couture | Resort Wear | Business Casual | Black Tie Optional
  `),
  genius: phrases(`
    Watteau Pleat | Cartridge Pleating | Accordion Pleats | Inverted Box Pleat | Knife Pleats | Fortuny Pleats | Kick Pleat | Broomstick Pleating | Sunburst Pleats | Pick Stitching |
    Hong Kong Seam Finish | Hand-Picked Zipper | Flat-Felled Seam | Lapped Seam | Welt Pocket | Bound Buttonhole | Rouleau Loop | Pad Stitching | Canvas Interlining | Swing Tack |
    Bertha Collar | Jabot | Ruff | Fichu | Chemisette | Pelerine | Gilet | Spats | Reticule | Chatelaine |
    Farthingale | Panniers | Bustle | Crinoline Cage | Bum Roll | Stomacher | Lacing Eyelet | Merry Widow Corset | Busk Closure | Corset Gores |
    Robe à la Française | Robe à l’Anglaise | Robe à la Polonaise | Hanbok | Zoot Suit | Barong Tagalog | Norfolk Jacket | Spencer Jacket | Inverness Cape | Ulster Coat |
    Court Mantua | Chemise à la Reine | Balayeuse | Tea Gown | Hobble Skirt | Áo Dài | Cycling Bloomers | Dirndl | Kilt | Sherwani |
    Duchesse Satin | Silk Faille | Ottoman Rib | Silk Shantung | Wool Barathea | Cotton Batiste | Dotted Swiss | Leno Weave | Bedford Cord | Cotton Lawn |
    Galloon Lace | Guipure Lace | Alençon Lace | Tambour Embroidery | Cutwork Embroidery | Blackwork Embroidery | Trapunto | Soutache Braid | Paillette | Passementerie |
    Scye | Sleeve Head Roll | Lapel Gorge | Melton Undercollar | Button Stance | Sleeve Pitch | Shoulder Suppression | Coin Pocket | Cuffed Trouser Break | Gusset |
    Wholecut Oxford | Stitchdown Construction | Blake Stitch | Norwegian Welt | Cuban Heel | Louis Heel | Venetian Slipper | Spectator Shoe | Galosh | D’Orsay Pump
  `),
} satisfies Record<Difficulty, string[]>;
