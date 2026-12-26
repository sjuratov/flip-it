import type { Difficulty } from '../types';

const phrases = (text: string): string[] => text.trim().split(/\s*\|\s*/);

export const famousPeoplePhrases = {
  family: phrases(`
    Albert Einstein | Marie Curie | Isaac Newton | Charles Darwin | Galileo Galilei | Jane Goodall | David Attenborough | Stephen Hawking | Neil Armstrong | Amelia Earhart |
    Harriet Tubman | Rosa Parks | Martin Luther King Jr. | Nelson Mandela | Mahatma Gandhi | Malala Yousafzai | Helen Keller | Florence Nightingale | Anne Frank | Mother Teresa |
    Abraham Lincoln | George Washington | Benjamin Franklin | Barack Obama | Michelle Obama | Winston Churchill | Queen Victoria | Elizabeth II | Diana Frances Spencer | Catherine the Great |
    Julius Caesar | Cleopatra VII | Alexander the Great | Genghis Khan | Napoleon Bonaparte | Joan of Arc | Henry VIII | Elizabeth I | Tutankhamun | Mansa Musa |
    William Shakespeare | Charles Dickens | Jane Austen | Mark Twain | Roald Dahl | Agatha Christie | Beatrix Potter | Hans Christian Andersen | J. R. R. Tolkien | C. S. Lewis |
    Lewis Carroll | Mary Shelley | Jules Verne | Edgar Allan Poe | J. K. Rowling | Dr. Seuss | A. A. Milne | Louisa May Alcott | Robert Louis Stevenson | Astrid Lindgren |
    Serena Williams | Venus Williams | Lionel Messi | Cristiano Ronaldo | Michael Jordan | LeBron James | Simone Biles | Usain Bolt | Muhammad Ali | Jackie Robinson |
    Katie Ledecky | Michael Phelps | Naomi Osaka | Megan Rapinoe | Roger Federer | Rafael Nadal | Novak Djokovic | Tiger Woods | Wayne Gretzky | Diego Maradona |
    Jackie Chan | Charlie Chaplin | Audrey Hepburn | Marilyn Monroe | Lucille Ball | Julie Andrews | Whoopi Goldberg | Robin Williams | Morgan Freeman | Tom Hanks |
    Denzel Washington | Meryl Streep | Harrison Ford | Samuel L. Jackson | Judi Dench | Bruce Lee | Oprah Winfrey | Steve Irwin | Julia Child | Harry Houdini
  `),
  'brain-burn': phrases(`
    Rosalind Franklin | Ada Lovelace | Grace Hopper | Katherine Johnson | Rachel Carson | Carl Sagan | Nikola Tesla | Louis Pasteur | Alexander Fleming | Dmitri Mendeleev |
    Niels Bohr | Richard Feynman | Erwin Schrödinger | Edwin Hubble | Mary Anning | Alfred Russel Wallace | Gregor Mendel | Barbara McClintock | Percy Julian | Chien-Shiung Wu |
    Sojourner Truth | Frederick Douglass | W. E. B. Du Bois | Ida B. Wells | Susan B. Anthony | Emmeline Pankhurst | Eleanor Roosevelt | Dolores Huerta | César Chávez | Wangari Maathai |
    Simone de Beauvoir | Émile Zola | George Orwell | Virginia Woolf | Samuel Beckett | Oscar Wilde | Fyodor Dostoevsky | Leo Tolstoy | Franz Kafka | Victor Hugo |
    Gabriel García Márquez | Isabel Allende | Jorge Luis Borges | Pablo Neruda | Chinua Achebe | Toni Morrison | Maya Angelou | James Baldwin | Octavia E. Butler | Ursula K. Le Guin |
    Naguib Mahfouz | Rabindranath Tagore | E. B. White | Laura Ingalls Wilder | L. M. Montgomery | Alexandre Dumas | Miguel de Cervantes | Emily Dickinson | Walt Whitman | Rudyard Kipling |
    Simón Bolívar | Toussaint Louverture | Haile Selassie | Kwame Nkrumah | Benazir Bhutto | Indira Gandhi | Golda Meir | Angela Merkel | Margaret Thatcher | Charles de Gaulle |
    Suleiman the Magnificent | Akbar the Great | Ashoka the Great | Qin Shi Huang | Kublai Khan | Saladin | Oliver Cromwell | Otto von Bismarck | Giuseppe Garibaldi | Peter the Great |
    Misty Copeland | Misty May-Treanor | Nadia Comăneci | Billie Jean King | Wilma Rudolph | Jesse Owens | Kareem Abdul-Jabbar | Florence Griffith Joyner | Jackie Joyner-Kersee | Yuna Kim |
    Tenzing Norgay | Edmund Hillary | Sacagawea | Marco Polo | Ibn Battuta | Zheng He | Sally Ride | Valentina Tereshkova | Jacques Cousteau | Sylvia Earle
  `),
  genius: phrases(`
    Emmy Noether | Lise Meitner | Cecilia Payne-Gaposchkin | Henrietta Swan Leavitt | Subrahmanyan Chandrasekhar | Satyendra Nath Bose | Jagadish Chandra Bose | Srinivasa Ramanujan | Abdus Salam | Dorothy Crowfoot Hodgkin |
    Maria Goeppert Mayer | Gerty Cori | Rita Levi-Montalcini | Tu Youyou | Nancy Grace Roman | Gertrude B. Elion | Alice Ball | Eunice Newton Foote | Inge Lehmann | Mary Somerville |
    Ibn al-Haytham | Al-Khwarizmi | Abu Rayhan al-Biruni | Nasir al-Din al-Tusi | Shen Kuo | Zhang Heng | Brahmagupta | Aryabhata | Émilie du Châtelet | Caroline Herschel |
    Fatima al-Fihri | Nzinga of Ndongo and Matamba | Yaa Asantewaa | Amina of Zazzau | Funmilayo Ransome-Kuti | Nana Asma'u | Leymah Gbowee | Fannie Lou Hamer | Bayard Rustin | Septima Poinsette Clark |
    Jovita Idár | Yuri Kochiyama | Larry Itliong | Fred Korematsu | Lucretia Mott | Lucy Stone | Mary Church Terrell | Mary McLeod Bethune | Alva Belmont | Alice Paul |
    Christine de Pizan | Sei Shōnagon | Murasaki Shikibu | Li Qingzhao | Ban Zhao | Sor Juana Inés de la Cruz | Phillis Wheatley | Mary Wollstonecraft | Olympe de Gouges | Germaine de Staël |
    Clarice Lispector | Assia Djebar | Ngũgĩ wa Thiong'o | Bessie Head | Wole Soyinka | Ama Ata Aidoo | Buchi Emecheta | Ousmane Sembène | Tayeb Salih | Mahmoud Darwish |
    Yosano Akiko | Natsume Sōseki | Ryūnosuke Akutagawa | Lu Xun | Eileen Chang | Pramoedya Ananta Toer | José Rizal | Gabriela Mistral | César Vallejo | Juan Rulfo |
    Sundiata Keita | Askia Muhammad I | Idris Alooma | Pachacuti Inca Yupanqui | Túpac Amaru II | Nezahualcoyotl | Túpac Katari | Bartolina Sisa | Manuela Sáenz | Policarpa Salavarrieta |
    Zenobia of Palmyra | Hatshepsut | Wu Zetian | Sejong the Great | Trưng Trắc | Rani Lakshmibai | Ahilyabai Holkar | Tomoe Gozen | Yi Sun-sin | Khutulun
  `),
} satisfies Record<Difficulty, string[]>;

export const historyPhrases = {
  family: phrases(`
    Stone Age | Bronze Age | Iron Age | Edo Period | Roman Empire | Ancient Egypt | Viking Age | Middle Ages | Renaissance | Industrial Revolution |
    Boston Tea Party | American Civil War | French Revolution | Fall of the Berlin Wall | First Moon Landing | Wright Brothers' First Flight | California Gold Rush | Great Fire of London | Sailing of the Mayflower | Signing of Magna Carta |
    Great Fire of Rome | Black Death | Spanish Armada of 1588 | Crusades | Hundred Years' War | Protestant Reformation | Cold War | Cuban Missile Crisis | Space Race | Treaty of Versailles |
    World War I | World War II | D-Day Landings | Attack on Pearl Harbor | Battle of Britain | Berlin Airlift | Battle of Waterloo | Battle of Hastings | Peloponnesian War | Battle of Marathon |
    Great Depression | Dust Bowl | Women's Suffrage in New Zealand | Homestead Act of 1862 | March on Washington in 1963 | Montgomery Bus Boycott | Freedom Rides | Selma to Montgomery Marches | End of Apartheid | Indian Independence |
    Boston Massacre | Continental Congress | Lewis and Clark Expedition | Oregon Trail Migration | Pony Express Mail Service | Louisiana Purchase | Emancipation Proclamation | Gettysburg Address | Signing of the U.S. Constitution | Oklahoma Land Run |
    Rosetta Stone | Dead Sea Scrolls | Declaration of Independence | Spanish Civil War | Bayeux Tapestry | New Deal | Vindolanda Tablets | Lascaux Cave Paintings | Lucy Fossil | Ötzi the Iceman |
    Founding of the United Nations | Founding of the Red Cross | Fall of Constantinople | Unification of Italy | Great Exhibition of 1851 | Great Smog of London | Opening of the Transcontinental Railroad | Ellis Island Immigration Station Opens | Alaska Purchase | Spanish-American War |
    Founding of the European Union | Desegregation of Little Rock Central High School | Revolutions of 1848 | Meiji Restoration | Russian Revolution of 1917 | German Reunification | Fall of the Soviet Union | Irish Potato Famine | Haitian Revolution | Mexican Revolution |
    Boxer Rebellion | First Voyage Around the World | Great Chicago Fire | San Francisco Earthquake of 1906 | Salem Witch Trials | Watergate Scandal | Opening of the Channel Tunnel | Mount St. Helens Eruption of 1980 | Founding of the National Park Service | Stonewall Uprising
  `),
  'brain-burn': phrases(`
    Neolithic Revolution | Late Bronze Age Collapse | Akkadian Empire | New Kingdom of Egypt | Achaemenid Empire | Maurya Empire | Gupta Empire | Tang Dynasty | Abbasid Caliphate | Mali Empire |
    Kingdom of Aksum | Vijayanagara Empire | Khmer Empire | Mughal Empire | Ottoman Conquest of Egypt | Aztec Triple Alliance | Founding of the Inca Empire | Heian Period | Bantu Migrations | Age of Enlightenment |
    Battle of Actium | Battle of Teutoburg Forest | Siege of Masada | Battle of Tours | Norman Conquest of Southern Italy | Treaty of Verdun | Investiture Controversy | Battle of Bouvines | Battle of Agincourt | Wars of the Roses |
    Peace of Westphalia | Diet of Worms | Defenestration of Prague in 1618 | Great Northern War | Glorious Revolution | Act of Union of 1707 | Jacobite Rising of 1745 | Seven Years' War | Lisbon Earthquake of 1755 | Congress of Vienna |
    Taiping Rebellion | First Opium War | Indian Rebellion of 1857 | Partition of Bengal in 1905 | Xinhai Revolution | May Fourth Movement | Long March | Easter Rising | Sutton Hoo Helmet | Carnation Revolution |
    Arab Revolt of 1916 | Sykes–Picot Agreement | Balfour Declaration | Salt March | Suez Crisis | Bandung Conference | Prague Spring | Velvet Revolution | Solidarity Movement in Poland | Helsinki Accords |
    Marshall Plan | Bretton Woods Conference | Yalta Conference | Potsdam Conference | Nuremberg Trials | Mau Mau Uprising | Algerian War of Independence | Ghanaian Independence | First Pan-African Congress | Zapatista Uprising |
    Atlantic Charter | Camp David Accords | Quebec Act of 1774 | Shays' Rebellion | Whiskey Rebellion | Seneca Falls Convention | Pullman Strike | Triangle Shirtwaist Factory Fire | Code of Hammurabi Stele | Tulsa Race Massacre |
    Phaistos Disc | Cyrus Cylinder | Narmer Palette | Mask of the Red Queen of Palenque | Lycurgus Cup | Behistun Inscription | Persepolis Fortification Tablets | Book of Kells | Lewis Chessmen | Staffordshire Hoard |
    Copper Scroll | Nebra Sky Disc | Riace Bronzes | Trundholm Sun Chariot | Alfred Jewel | Piltdown Man Hoax | Lydian Lion Coin | Ur-Nammu Law Tablet | Mohenjo-daro Dancing Girl | Tōdai-ji Great Buddha
  `),
  genius: phrases(`
    Treaty of Kadesh | Amarna Period | Battle of Qarqar | Assyrian Sack of Thebes | Battle of Megiddo in 1457 BCE | Destruction of Ugarit | Reforms of Solon | Ionian Revolt | Peace of Nicias | Sicilian Expedition |
    Battle of Leuctra | Sacred War of Phocis | Battle of Gaugamela | Wars of the Diadochi | War of the Mercenaries in Carthage | Social War in the Roman Republic | Catilinarian Conspiracy | Crisis of the Third Century | Constitutio Antoniniana | Edict of Milan |
    Council of Chalcedon | Nika Riots | Plague of Justinian | Battle of Yarmouk | Battle of Talas | An Lushan Rebellion | Huang Chao Rebellion | Battle of White Wolf Mountain | Đại Việt's Battle of Bạch Đằng in 938 | Great Anti-Buddhist Persecution |
    Bulgarian Conversion to Christianity | Council of Clermont | Concordat of Worms | Battle of Manzikert | Battle of Myriokephalon | Treaty of Nymphaeum in 1261 | Battle of Ain Jalut | Sicilian Vespers | Mongol Siege of Xiangyang | Nanboku-chō Period |
    Hussite Wars | Battle of Grunwald | Peace of Lodi | Expulsion of the Moriscos | Union of Lublin | Portuguese Restoration War | Revolt of the Comuneros | Dutch Revolt | Battle of Lepanto | Treaty of Nerchinsk |
    Pugachev's Rebellion | War of the Austrian Succession | Russo-Persian Treaty of Gulistan | Treaty of Tordesillas | Dutch Tulip Mania | South Sea Bubble | Pueblo Revolt | Pontiac's War | Battle of Adwa | Anglo-Zanzibar War |
    Mfecane | Fashoda Incident | Maji Maji Rebellion | Treaty of Waitangi | Eureka Stockade | Musket Wars | Java War of 1825 | Aceh War | Boshin War | Satsuma Rebellion |
    Treaty of Portsmouth | Mukden Incident | Treaty of Shimonoseki | Donghak Peasant Revolution | Gapsin Coup | March First Movement | Gwangju Uprising | Battle of Khalkhin Gol | Simla Convention of 1914 | Wafd Delegation of 1919 |
    Batak Wars | Jallianwala Bagh Massacre | Moplah Rebellion | Quit India Movement | Telangana Rebellion | Tlatelolco Massacre | Cochabamba Water War | Conference of Algeciras | Italo-Turkish War | Rif War |
    Seikilos Epitaph | Minoan Snake Goddess Figurines | Hittite Laws Clay Tablets | Ugaritic Baal Cycle Tablets | Dipylon Inscription | Grave Stele of Hegeso | Bactrian Gold Crown of Tillya Tepe | Pazyryk Carpet | Braganza Fibula | Gundestrup Cauldron
  `),
} satisfies Record<Difficulty, string[]>;

export const mythsLegendsPhrases = {
  family: phrases(`
    Zeus | Hera | Poseidon | Athena | Aphrodite | Iris, Greek Goddess of the Rainbow | Artemis | Hermes | Hecate | Demeter |
    Dionysus | Hephaestus | Ares | Persephone | Hestia | Eros | Pan | Helios | Selene | Tyche |
    Hercules | Achilles | Odysseus | Perseus | Theseus | Jason of the Argonauts | Orpheus | King Midas | Hippolyta | Romulus |
    Medusa | Pegasus | Minotaur | Cerberus | Basilisk | Chimera | Lernaean Hydra | Harpy | Greek Sphinx | Greek Siren |
    Odin | Freya | Frigg | Baldur | Heimdall | Tyr | Fenrir | Midgard Serpent | Sleipnir | Valkyrie |
    Ra | Anubis | Osiris | Isis | Horus | Set | Bastet | Thoth | Sekhmet | Sobek |
    Unicorn | Griffin | Phoenix | Werewolf | Sea Serpent | Centaur | Fairy | Goblin | Troll | Gnome |
    Leprechaun | Banshee | Kelpie | Kraken | Anansi | Bigfoot | Yeti | Chupacabra | Jersey Devil | Jackalope |
    Monkey King | Jade Emperor | Nezha | Chang'e | Hou Yi | Mazu | Guan Yin | Baba Yaga | Kitsune | Kappa |
    Ganesha | Hanuman | Krishna | Rama | Sita | Ravana | Shiva | Lakshmi | Saraswati | Parvati
  `),
  'brain-burn': phrases(`
    Cassandra of Troy | Helen of Troy | Hector of Troy | Andromache | Paris of Troy | Agamemnon | Clytemnestra | Orestes | Electra | Aeneas |
    Atalanta | Medea | Ariadne | Bellerophon | Sisyphus | Tantalus | Pygmalion of Cyprus | Galatea the Statue | Eurydice | Narcissus |
    Echo the Nymph | Callisto | Daphne | Charon | Chiron | Ganymede | Hyacinthus | Phaethon | Prometheus | Epimetheus |
    Nyx | Erebus | Gaia | Uranus | Cronus | Rhea | Atlas | Oceanus | Thetis | Nemesis |
    Typhon | Cetus | Scylla | Charybdis | Lamia | Empusa | Calydonian Boar | Stymphalian Birds | Nemean Lion | Ladon |
    Ymir | Skadi | Njord | Idunn | Bragi | Sif | Hel | Nidhogg | Ratatoskr | Hugin and Munin |
    Hathor | Nephthys | Ptah | Khnum | Amun | Shu | Tefnut | Nut | Geb | Taweret |
    Quetzalcoatl | Tezcatlipoca | Tlaloc | Huitzilopochtli | Xipe Totec | Mictlantecuhtli | Coatlicue | Ix Chel | Chaac | Hunahpu |
    Tengu | Yuki-onna | Nurikabe | Nekomata | Rokurokubi | Shuten-dōji | Amaterasu | Susanoo | Tsukuyomi | Inari |
    Brigid | The Dagda | The Morrígan | Lugh | Cú Chulainn | Fionn mac Cumhaill | Manannán mac Lir | Púca | Selkie | Dullahan
  `),
  genius: phrases(`
    Ereshkigal | Nergal | Enki | Enlil | Ninhursag | Marduk | Tiamat | Anshar | Kishar | Geshtinanna |
    Dumuzi | Inanna | Ninurta | Utnapishtim | Humbaba | Pazuzu | Lamashtu | Anzû | Apkallu | Lahmu |
    Apep | Wepwawet | Seshat | Khonsu | Nekhbet | Wadjet | Neith | Satis | Anuket | Meretseger |
    Veles | Perun | Mokosh | Svarog | Dazhbog | Chernobog | Zorya | Domovoi | Kikimora | Likho |
    Cernunnos | Epona | Taranis | Maponos | Arawn | Pwyll | Rhiannon | Blodeuwedd | Lleu Llaw Gyffes | Gwydion |
    Kullervo | Väinämöinen | Ilmarinen | Louhi | Lemminkäinen | Ahti | Mielikki | Tapio | Tuonetar | Iku-Turso |
    Pangu | Nüwa | Fuxi | Shennong | Xiwangmu | Erlang Shen | Lei Gong | Gonggong | Zhurong | Jingwei |
    Ōkuninushi | Sarutahiko | Ame-no-Uzume | Takemikazuchi | Toyotama-hime | Yamata no Orochi | Ushi-oni | Jorōgumo | Bake-kujira | Teke Teke |
    Nanabozho | Glooscap | Sedna | Qalupalik | Amarok | Akhlut | Ijiraq | Pinga | Anguta | Nanook |
    Tangaroa | Tāne Mahuta | Rongo-mā-Tāne | Tūmatauenga | Tāwhirimātea | Hine-nui-te-pō | Whaitiri | Tinirau | Hinauri | Pania of the Reef
  `),
} satisfies Record<Difficulty, string[]>;
