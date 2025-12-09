(() => {
  if (window.__meetMojiEmojiMap) {
    return;
  }

  const baseMappings = {
    hello: '👋',
    hi: '👋',
    hey: '👋',
    thanks: '🙏',
    thank: '🙏',
    welcome: '🙌',
    love: '❤️',
    ok: '👌',
    okay: '👌',
    cool: '😎',
    awesome: '🤩',
    wow: '😮',
    yes: '✅',
    no: '❌',
    maybe: '🤷',
    question: '❓',
    coffee: '☕',
    tea: '🍵',
    lunch: '🍱',
    meeting: '📅',
    meetings: '📅',
    agenda: '🗒️',
    agendas: '🗒️',
    goal: '🎯',
    goals: '🎯',
    target: '🎯',
    targets: '🎯',
    kpi: '📊',
    kpis: '📊',
    metric: '📊',
    metrics: '📊',
    consensus: '🤝',
    alignment: '🤝',
    align: '🤝',
    steps: '🪜',
    roadmap: '🛣️',
    milestone: '📍',
    milestones: '📍',
    today: '📆',
    tomorrow: '🗓️',
    deadline: '⏳',
    code: '💻',
    bug: '🐞',
    deploy: '🚀',
    idea: '💡',
    money: '💰',
    book: '📚',
    read: '📖',
    write: '✍️'
  };

  const groupedMappings = [
    {
      emoji: '🐶',
      words: [
        'dog',
        'dogs',
        'puppy',
        'puppies',
        'hound',
        'hounds',
        'doggo',
        'doggos',
        'canine',
        'canines'
      ]
    },
    {
      emoji: '🐱',
      words: [
        'cat',
        'cats',
        'kitten',
        'kittens',
        'kitty',
        'kitties',
        'feline',
        'felines'
      ]
    },
    {
      emoji: '🦁',
      words: [
        'lion',
        'lions',
        'lioness',
        'lionesses',
        'pride'
      ]
    },
    {
      emoji: '🐯',
      words: [
        'tiger',
        'tigers',
        'tigress',
        'tigresses'
      ]
    },
    {
      emoji: '🐻',
      words: [
        'bear',
        'bears',
        'grizzly',
        'polar',
        'cub',
        'cubs'
      ]
    },
    {
      emoji: '🐺',
      words: [
        'wolf',
        'wolves',
        'howl'
      ]
    },
    {
      emoji: '🦊',
      words: [
        'fox',
        'foxes',
        'vixen'
      ]
    },
    {
      emoji: '🐼',
      words: [
        'panda',
        'pandas'
      ]
    },
    {
      emoji: '🐨',
      words: [
        'koala',
        'koalas'
      ]
    },
    {
      emoji: '🦥',
      words: [
        'sloth',
        'sloths'
      ]
    },
    {
      emoji: '🐵',
      words: [
        'monkey',
        'monkeys',
        'primate',
        'primates'
      ]
    },
    {
      emoji: '🦍',
      words: [
        'gorilla',
        'gorillas',
        'ape',
        'apes',
        'chimp',
        'chimps',
        'chimpanzee',
        'chimpanzees'
      ]
    },
    {
      emoji: '🦓',
      words: [
        'zebra',
        'zebras'
      ]
    },
    {
      emoji: '🦒',
      words: [
        'giraffe',
        'giraffes'
      ]
    },
    {
      emoji: '🐘',
      words: [
        'elephant',
        'elephants',
        'calf',
        'calves'
      ]
    },
    {
      emoji: '🦏',
      words: [
        'rhino',
        'rhinos',
        'rhinoceros',
        'rhinoceroses'
      ]
    },
    {
      emoji: '🦛',
      words: [
        'hippo',
        'hippos',
        'hippopotamus',
        'hippopotami'
      ]
    },
    {
      emoji: '🐴',
      words: [
        'horse',
        'horses',
        'stallion',
        'stallions',
        'mare',
        'mares',
        'pony',
        'ponies'
      ]
    },
    {
      emoji: '🐎',
      words: [
        'gallop',
        'ride',
        'riding',
        'rider'
      ]
    },
    {
      emoji: '🐂',
      words: [
        'bull',
        'bulls',
        'ox',
        'oxen',
        'bovine'
      ]
    },
    {
      emoji: '🐄',
      words: [
        'cow',
        'cows',
        'cattle',
        'herd'
      ]
    },
    {
      emoji: '🐖',
      words: [
        'pig',
        'pigs',
        'hog',
        'hogs',
        'boar',
        'boars'
      ]
    },
    {
      emoji: '🐐',
      words: [
        'goat',
        'goats',
        'kid',
        'kids'
      ]
    },
    {
      emoji: '🐑',
      words: [
        'sheep',
        'lamb',
        'lambs',
        'ewe',
        'ewes',
        'ram',
        'rams'
      ]
    },
    {
      emoji: '🐏',
      words: [
        'pasture',
        'graze',
        'grazing'
      ]
    },
    {
      emoji: '🦌',
      words: [
        'deer',
        'does',
        'buck',
        'bucks',
        'antler',
        'antlers'
      ]
    },
    {
      emoji: '🦬',
      words: [
        'bison',
        'buffalo',
        'buffaloes'
      ]
    },
    {
      emoji: '🦙',
      words: [
        'llama',
        'llamas',
        'alpaca',
        'alpacas'
      ]
    },
    {
      emoji: '🐪',
      words: [
        'camel',
        'camels',
        'dromedary'
      ]
    },
    {
      emoji: '🦘',
      words: [
        'kangaroo',
        'kangaroos',
        'wallaby',
        'wallabies'
      ]
    },
    {
      emoji: '🦡',
      words: [
        'badger',
        'badgers'
      ]
    },
    {
      emoji: '🦦',
      words: [
        'otter',
        'otters'
      ]
    },
    {
      emoji: '🦫',
      words: [
        'beaver',
        'beavers'
      ]
    },
    {
      emoji: '🦝',
      words: [
        'raccoon',
        'raccoons'
      ]
    },
    {
      emoji: '🦨',
      words: [
        'skunk',
        'skunks'
      ]
    },
    {
      emoji: '🦔',
      words: [
        'hedgehog',
        'hedgehogs'
      ]
    },
    {
      emoji: '🐿️',
      words: [
        'squirrel',
        'squirrels',
        'chipmunk',
        'chipmunks'
      ]
    },
    {
      emoji: '🐇',
      words: [
        'rabbit',
        'rabbits',
        'bunny',
        'bunnies',
        'hare',
        'hares'
      ]
    },
    {
      emoji: '🐁',
      words: [
        'mouse',
        'mice'
      ]
    },
    {
      emoji: '🐀',
      words: [
        'rat',
        'rats',
        'rodent',
        'rodents'
      ]
    },
    {
      emoji: '🐹',
      words: [
        'hamster',
        'hamsters',
        'gerbil',
        'gerbils'
      ]
    },
    {
      emoji: '🦇',
      words: [
        'bat',
        'bats'
      ]
    },
    {
      emoji: '🐬',
      words: [
        'dolphin',
        'dolphins'
      ]
    },
    {
      emoji: '🐋',
      words: [
        'whale',
        'whales',
        'orca',
        'orcas'
      ]
    },
    {
      emoji: '🦈',
      words: [
        'shark',
        'sharks'
      ]
    },
    {
      emoji: '🦭',
      words: [
        'seal',
        'seals',
        'sea lion',
        'sea lions',
        'walrus',
        'walruses'
      ]
    },
    {
      emoji: '🐧',
      words: [
        'penguin',
        'penguins'
      ]
    },
    {
      emoji: '🦩',
      words: [
        'flamingo',
        'flamingos'
      ]
    },
    {
      emoji: '🦢',
      words: [
        'swan',
        'swans'
      ]
    },
    {
      emoji: '🦆',
      words: [
        'duck',
        'ducks',
        'duckling',
        'ducklings'
      ]
    },
    {
      emoji: '🦢',
      words: [
        'goose',
        'geese',
        'gander'
      ]
    },
    {
      emoji: '🐓',
      words: [
        'chicken',
        'chickens',
        'rooster',
        'roosters',
        'hen',
        'hens',
        'chick',
        'chicks'
      ]
    },
    {
      emoji: '🦃',
      words: [
        'turkey',
        'turkeys'
      ]
    },
    {
      emoji: '🦚',
      words: [
        'peacock',
        'peacocks',
        'peahen'
      ]
    },
    {
      emoji: '🦜',
      words: [
        'parrot',
        'parrots',
        'macaw',
        'macaws',
        'cockatoo',
        'cockatoos'
      ]
    },
    {
      emoji: '🦅',
      words: [
        'eagle',
        'eagles'
      ]
    },
    {
      emoji: '🦅',
      words: [
        'hawk',
        'hawks',
        'falcon',
        'falcons'
      ]
    },
    {
      emoji: '🦉',
      words: [
        'owl',
        'owls'
      ]
    },
    {
      emoji: '🐦',
      words: [
        'bird',
        'birds',
        'sparrow',
        'sparrows',
        'robin',
        'robins',
        'bluebird',
        'bluebirds',
        'cardinal',
        'cardinals'
      ]
    },
    {
      emoji: '🐧',
      words: [
        'puffin',
        'puffins'
      ]
    },
    {
      emoji: '🕊️',
      words: [
        'dove',
        'doves',
        'peace'
      ]
    },
    {
      emoji: '🪶',
      words: [
        'feather',
        'feathers',
        'quill'
      ]
    },
    {
      emoji: '🦋',
      words: [
        'butterfly',
        'butterflies'
      ]
    },
    {
      emoji: '🐛',
      words: [
        'caterpillar',
        'caterpillars',
        'larva',
        'larvae'
      ]
    },
    {
      emoji: '🐝',
      words: [
        'bee',
        'bees',
        'honeybee',
        'honeybees',
        'queen bee'
      ]
    },
    {
      emoji: '🐞',
      words: [
        'ladybug',
        'ladybugs',
        'ladybird'
      ]
    },
    {
      emoji: '🐜',
      words: [
        'ant',
        'ants'
      ]
    },
    {
      emoji: '🪲',
      words: [
        'beetle',
        'beetles',
        'scarab',
        'scarabs'
      ]
    },
    {
      emoji: '🕷️',
      words: [
        'spider',
        'spiders'
      ]
    },
    {
      emoji: '🦂',
      words: [
        'scorpion',
        'scorpions'
      ]
    },
    {
      emoji: '🦀',
      words: [
        'crab',
        'crabs'
      ]
    },
    {
      emoji: '🦞',
      words: [
        'lobster',
        'lobsters'
      ]
    },
    {
      emoji: '🦐',
      words: [
        'shrimp',
        'prawn',
        'prawns'
      ]
    },
    {
      emoji: '🐙',
      words: [
        'octopus',
        'octopi',
        'octopuses'
      ]
    },
    {
      emoji: '🦑',
      words: [
        'squid',
        'squids',
        'cuttlefish'
      ]
    },
    {
      emoji: '🐚',
      words: [
        'shell',
        'shells',
        'seashell',
        'seashells'
      ]
    },
    {
      emoji: '🪸',
      words: [
        'coral',
        'reef'
      ]
    },
    {
      emoji: '🐢',
      words: [
        'turtle',
        'turtles',
        'tortoise',
        'tortoises'
      ]
    },
    {
      emoji: '🦎',
      words: [
        'lizard',
        'lizards',
        'gecko',
        'geckos',
        'iguana',
        'iguanas'
      ]
    },
    {
      emoji: '🐍',
      words: [
        'snake',
        'snakes',
        'cobra',
        'cobras',
        'python',
        'pythons',
        'viper',
        'vipers'
      ]
    },
    {
      emoji: '🐊',
      words: [
        'crocodile',
        'crocodiles',
        'alligator',
        'alligators',
        'gator',
        'gators'
      ]
    },
    {
      emoji: '🐸',
      words: [
        'frog',
        'frogs',
        'toad',
        'toads'
      ]
    },
    {
      emoji: '🦎',
      words: [
        'chameleon',
        'chameleons'
      ]
    },
    {
      emoji: '🦎',
      words: [
        'salamander',
        'salamanders',
        'newt',
        'newts'
      ]
    },
    {
      emoji: '🐟',
      words: [
        'fish',
        'fishes',
        'goldfish',
        'carp'
      ]
    },
    {
      emoji: '🐠',
      words: [
        'tropical',
        'reef fish'
      ]
    },
    {
      emoji: '🐡',
      words: [
        'puffer',
        'pufferfish',
        'blowfish'
      ]
    },
    {
      emoji: '🐬',
      words: [
        'porpoise',
        'porpoises'
      ]
    },
    {
      emoji: '🦈',
      words: [
        'great white',
        'hammerhead'
      ]
    },
    {
      emoji: '🐟',
      words: [
        'salmon',
        'trout',
        'tuna',
        'cod',
        'bass',
        'catfish',
        'sardine',
        'sardines',
        'anchovy',
        'anchovies',
        'mackerel'
      ]
    },
    {
      emoji: '🐙',
      words: [
        'tentacle',
        'tentacles'
      ]
    },
    {
      emoji: '🌊',
      words: [
        'ocean',
        'sea',
        'seaside',
        'wave',
        'waves'
      ]
    },
    {
      emoji: '🔥',
      words: [
        'fire',
        'flame',
        'flames',
        'burn',
        'burning',
        'hot'
      ]
    },
    {
      emoji: '💧',
      words: [
        'water',
        'waters',
        'raindrop',
        'raindrops'
      ]
    },
    {
      emoji: '☔',
      words: [
        'rain',
        'raining',
        'storm',
        'storms',
        'shower',
        'showers'
      ]
    },
    {
      emoji: '❄️',
      words: [
        'snow',
        'snowing',
        'snowflake',
        'snowflakes',
        'ice',
        'icy',
        'freeze',
        'freezing'
      ]
    },
    {
      emoji: '⚡',
      words: [
        'lightning',
        'thunder',
        'electric',
        'electricity'
      ]
    },
    {
      emoji: '🌪️',
      words: [
        'tornado',
        'twister',
        'cyclone',
        'hurricane',
        'stormy'
      ]
    },
    {
      emoji: '🌈',
      words: [
        'rainbow',
        'rainbows'
      ]
    },
    {
      emoji: '☀️',
      words: [
        'sun',
        'sunny',
        'daylight',
        'sunshine'
      ]
    },
    {
      emoji: '🌙',
      words: [
        'moon',
        'night',
        'midnight',
        'evening'
      ]
    },
    {
      emoji: '⭐',
      words: [
        'star',
        'stars',
        'starlight'
      ]
    },
    {
      emoji: '💫',
      words: [
        'sparkle',
        'sparkles',
        'glitter',
        'glow'
      ]
    },
    {
      emoji: '🌍',
      words: [
        'world',
        'globe',
        'earth',
        'planet'
      ]
    },
    {
      emoji: '🌋',
      words: [
        'volcano',
        'eruption',
        'volcanic'
      ]
    },
    {
      emoji: '🏔️',
      words: [
        'mountain',
        'mountains',
        'peak',
        'peaks',
        'summit',
        'alps'
      ]
    },
    {
      emoji: '🏜️',
      words: [
        'desert',
        'sahara',
        'dune',
        'dunes'
      ]
    },
    {
      emoji: '🏝️',
      words: [
        'island',
        'islands',
        'beach',
        'beaches',
        'coast',
        'coastal'
      ]
    },
    {
      emoji: '🏞️',
      words: [
        'valley',
        'valleys',
        'canyon',
        'canyons'
      ]
    },
    {
      emoji: '🌁',
      words: [
        'fog',
        'foggy',
        'mist',
        'misty'
      ]
    },
    {
      emoji: '🌻',
      words: [
        'flower',
        'flowers',
        'garden',
        'gardens',
        'bloom',
        'blooms'
      ]
    },
    {
      emoji: '🌳',
      words: [
        'tree',
        'trees',
        'forest',
        'forests',
        'woods',
        'woodland'
      ]
    },
    {
      emoji: '🍂',
      words: [
        'leaf',
        'leaves',
        'autumn',
        'fall'
      ]
    },
    {
      emoji: '🌱',
      words: [
        'plant',
        'plants',
        'seed',
        'seeds',
        'sprout',
        'sprouts',
        'grow',
        'grows',
        'growing'
      ]
    },
    {
      emoji: '🌾',
      words: [
        'harvest',
        'grain',
        'wheat',
        'corn'
      ]
    },
    {
      emoji: '🍎',
      words: [
        'apple',
        'apples',
        'fruit',
        'fruits'
      ]
    },
    {
      emoji: '🍌',
      words: [
        'banana',
        'bananas'
      ]
    },
    {
      emoji: '🍇',
      words: [
        'grape',
        'grapes',
        'vineyard'
      ]
    },
    {
      emoji: '🍓',
      words: [
        'berry',
        'berries',
        'strawberry',
        'strawberries',
        'blueberry',
        'blueberries'
      ]
    },
    {
      emoji: '🍑',
      words: [
        'peach',
        'peaches'
      ]
    },
    {
      emoji: '🍍',
      words: [
        'pineapple',
        'pineapples'
      ]
    },
    {
      emoji: '🍉',
      words: [
        'watermelon',
        'melons',
        'melon'
      ]
    },
    {
      emoji: '🥥',
      words: [
        'coconut',
        'coconuts'
      ]
    },
    {
      emoji: '🥑',
      words: [
        'avocado',
        'avocados'
      ]
    },
    {
      emoji: '🍅',
      words: [
        'tomato',
        'tomatoes'
      ]
    },
    {
      emoji: '🥕',
      words: [
        'carrot',
        'carrots'
      ]
    },
    {
      emoji: '🥔',
      words: [
        'potato',
        'potatoes',
        'spud',
        'spuds'
      ]
    },
    {
      emoji: '🥦',
      words: [
        'broccoli',
        'broccolini'
      ]
    },
    {
      emoji: '🥬',
      words: [
        'lettuce',
        'greens',
        'kale',
        'spinach'
      ]
    },
    {
      emoji: '🌶️',
      words: [
        'pepper',
        'peppers',
        'chili',
        'chilies'
      ]
    },
    {
      emoji: '🍞',
      words: [
        'bread',
        'loaf',
        'loaves',
        'toast'
      ]
    },
    {
      emoji: '🥐',
      words: [
        'croissant',
        'pastry',
        'pastries'
      ]
    },
    {
      emoji: '🥨',
      words: [
        'pretzel',
        'pretzels'
      ]
    },
    {
      emoji: '🥯',
      words: [
        'bagel',
        'bagels'
      ]
    },
    {
      emoji: '🧀',
      words: [
        'cheese',
        'cheesy'
      ]
    },
    {
      emoji: '🍗',
      words: [
        'chicken leg',
        'drumstick'
      ]
    },
    {
      emoji: '🥩',
      words: [
        'steak',
        'meat',
        'beef',
        'sirloin'
      ]
    },
    {
      emoji: '🍔',
      words: [
        'burger',
        'burgers',
        'hamburger',
      ]
    },
    {
      emoji: '🍟',
      words: [
        'fries',
        'fry',
        'fried',
        'greedy',
        'fat',
      ]
    },
    {
      emoji: '🌭',
      words: [
        'hotdog',
        'hotdogs'
      ]
    },
    {
      emoji: '🍕',
      words: [
        'pizza',
        'pizzas',
        'slice'
      ]
    },
    {
      emoji: '🥪',
      words: [
        'sandwich',
        'sandwiches',
        'sub',
        'subs'
      ]
    },
    {
      emoji: '🍝',
      words: [
        'pasta',
        'spaghetti',
        'noodle',
        'noodles'
      ]
    },
    {
      emoji: '🍜',
      words: [
        'ramen',
        'pho',
        'broth'
      ]
    },
    {
      emoji: '🍣',
      words: [
        'sushi',
        'sashimi',
        'nigiri'
      ]
    },
    {
      emoji: '🍱',
      words: [
        'bento',
        'lunchbox'
      ]
    },
    {
      emoji: '🍲',
      words: [
        'soup',
        'stew',
        'stews'
      ]
    },
    {
      emoji: '🍛',
      words: [
        'curry',
        'curries'
      ]
    },
    {
      emoji: '🍙',
      words: [
        'rice ball',
        'onigiri'
      ]
    },
    {
      emoji: '🍚',
      words: [
        'rice',
        'grain bowl'
      ]
    },
    {
      emoji: '🥣',
      words: [
        'cereal',
        'oatmeal',
        'porridge'
      ]
    },
    {
      emoji: '🍳',
      words: [
        'egg',
        'eggs',
        'omelet',
        'omelette'
      ]
    },
    {
      emoji: '🧇',
      words: [
        'waffle',
        'waffles'
      ]
    },
    {
      emoji: '🥞',
      words: [
        'pancake',
        'pancakes',
        'flapjack'
      ]
    },
    {
      emoji: '🧁',
      words: [
        'cupcake',
        'cupcakes',
        'treat'
      ]
    },
    {
      emoji: '🍰',
      words: [
        'cake',
        'cakes',
        'slice of cake'
      ]
    },
    {
      emoji: '🍩',
      words: [
        'donut',
        'donuts',
        'doughnut',
        'doughnuts'
      ]
    },
    {
      emoji: '🍪',
      words: [
        'cookie',
        'cookies',
        'biscuit',
        'biscuits'
      ]
    },
    {
      emoji: '🍫',
      words: [
        'chocolate',
        'chocolates'
      ]
    },
    {
      emoji: '🍬',
      words: [
        'candy',
        'candies',
        'sweet',
        'sweets'
      ]
    },
    {
      emoji: '🍭',
      words: [
        'lollipop',
        'lollipops'
      ]
    },
    {
      emoji: '🍦',
      words: [
        'ice cream',
        'sundae',
        'sundaes',
        'gelato'
      ]
    },
    {
      emoji: '🍧',
      words: [
        'shaved ice',
        'snow cone'
      ]
    },
    {
      emoji: '🥤',
      words: [
        'soda',
        'pop',
        'soft drink'
      ]
    },
    {
      emoji: '🧋',
      words: [
        'boba',
        'bubble tea',
        'milk tea'
      ]
    },
    {
      emoji: '🥛',
      words: [
        'milk',
        'dairy'
      ]
    },
    {
      emoji: '🍺',
      words: [
        'beer',
        'beers',
        'brew',
        'brewery'
      ]
    },
    {
      emoji: '🍷',
      words: [
        'wine',
        'wines',
        'vino'
      ]
    },
    {
      emoji: '🍸',
      words: [
        'cocktail',
        'cocktails',
        'martini'
      ]
    },
    {
      emoji: '🍹',
      words: [
        'mocktail',
        'pina colada',
        'margarita'
      ]
    },
    {
      emoji: '🥂',
      words: [
        'cheers',
        'toast',
        'celebrate',
        'celebration'
      ]
    },
    {
      emoji: '🍾',
      words: [
        'champagne',
        'bubbly',
        'sparkling'
      ]
    },
    {
      emoji: '🥃',
      words: [
        'whiskey',
        'bourbon',
        'scotch'
      ]
    },
    {
      emoji: '🍵',
      words: [
        'matcha',
        'green tea',
        'herbal tea'
      ]
    },
    {
      emoji: '☕',
      words: [
        'espresso',
        'latte',
        'cappuccino',
        'mocha'
      ]
    },
    {
      emoji: '🧊',
      words: [
        'ice',
        'iced',
        'on the rocks'
      ]
    },
    {
      emoji: '😀',
      words: [
        'happy',
        'happier',
        'happiest',
        'glad',
        'cheerful',
        'cheery',
        'joyful',
        'joyous'
      ]
    },
    {
      emoji: '😁',
      words: [
        'grin',
        'grinning',
        'smile',
        'smiling',
        'smiled'
      ]
    },
    {
      emoji: '🤣',
      words: [
        'laugh',
        'laughs',
        'laughing',
        'lol',
        'lmao',
        'rofl'
      ]
    },
    {
      emoji: '😊',
      words: [
        'content',
        'pleased',
        'satisfied',
        'grateful',
        'thankful',
        'appreciative'
      ]
    },
    {
      emoji: '🤗',
      words: [
        'hug',
        'hugs',
        'hugging',
        'cuddle',
        'cuddles'
      ]
    },
    {
      emoji: '😍',
      words: [
        'love',
        'loving',
        'lovely',
        'adore',
        'adoring',
        'smitten'
      ]
    },
    {
      emoji: '😘',
      words: [
        'kiss',
        'kisses',
        'kissing'
      ]
    },
    {
      emoji: '😇',
      words: [
        'blessed',
        'angelic',
        'pure'
      ]
    },
    {
      emoji: '😌',
      words: [
        'relaxed',
        'relax',
        'relaxing',
        'calm',
        'calmer',
        'calmest',
        'peaceful',
        'peace'
      ]
    },
    {
      emoji: '🤤',
      words: [
        'craving',
        'hungry',
        'starving'
      ]
    },
    {
      emoji: '😴',
      words: [
        'sleepy',
        'sleeping',
        'asleep',
        'nap',
        'napping',
        'bedtime'
      ]
    },
    {
      emoji: '🥱',
      words: [
        'tired',
        'boring',
        'bored',
        'lame',
        'exhausted',
        'fatigued',
        'worn',
        'worn-out'
      ]
    },
    {
      emoji: '😪',
      words: [
        'drowsy',
        'dozing'
      ]
    },
    {
      emoji: '🤒',
      words: [
        'sick',
        'ill',
        'fever',
        'flu',
        'cold',
        'cough'
      ]
    },
    {
      emoji: '🤕',
      words: [
        'hurt',
        'injured',
        'injury',
        'aching',
        'ache'
      ]
    },
    {
      emoji: '🤢',
      words: [
        'nauseous',
        'nausea',
        'gross',
        'disgusted'
      ]
    },
    {
      emoji: '🤮',
      words: [
        'vomit',
        'vomiting',
        'barf'
      ]
    },
    {
      emoji: '🤧',
      words: [
        'sneeze',
        'sneezing',
        'allergy',
        'allergies'
      ]
    },
    {
      emoji: '🥵',
      words: [
        'hot',
        'heat',
        'burning',
        'sweltering'
      ]
    },
    {
      emoji: '🥶',
      words: [
        'cold',
        'freezing',
        'chilly',
        'frosty'
      ]
    },
    {
      emoji: '😷',
      words: [
        'mask',
        'masked',
        'quarantine'
      ]
    },
    {
      emoji: '🤠',
      words: [
        'yee-haw',
        'cowboy',
        'western'
      ]
    },
    {
      emoji: '😎',
      words: [
        'cool',
        'chill',
        'smooth',
        'suave'
      ]
    },
    {
      emoji: '🤓',
      words: [
        'nerd',
        'nerdy',
        'geek',
        'geeky',
        'study',
        'studying'
      ]
    },
    {
      emoji: '🧐',
      words: [
        'inspect',
        'inspection',
        'analysis',
        'analyze',
        'examining'
      ]
    },
    {
      emoji: '🤔',
      words: [
        'think',
        'thinking',
        'ponder',
        'pondering',
        'consider',
        'considering',
        'questioning'
      ]
    },
    {
      emoji: '🤨',
      words: [
        'skeptical',
        'side-eye',
        'dubious',
        'uncertain',
        'unsure'
      ]
    },
    {
      emoji: '😐',
      words: [
        'neutral',
        'meh',
        'blah',
        'average'
      ]
    },
    {
      emoji: '😑',
      words: [
        'blank',
        'expressionless'
      ]
    },
    {
      emoji: '😶',
      words: [
        'speechless',
        'silent',
        'wordless'
      ]
    },
    {
      emoji: '🙄',
      words: [
        'eyeroll',
        'eyerolling',
        'over it'
      ]
    },
    {
      emoji: '😏',
      words: [
        'smirk',
        'smirking',
        'sly',
        'slyly'
      ]
    },
    {
      emoji: '😒',
      words: [
        'unamused',
        'annoyed',
        'irritated',
        'bothered'
      ]
    },
    {
      emoji: '😔',
      words: [
        'sad',
        'down',
        'melancholy',
        'blue'
      ]
    },
    {
      emoji: '😞',
      words: [
        'disappointed',
        'disappointing',
        'let down'
      ]
    },
    {
      emoji: '😟',
      words: [
        'worried',
        'nervous',
        'anxious',
        'anxiety'
      ]
    },
    {
      emoji: '😢',
      words: [
        'cry',
        'crying',
        'tears',
        'tearful',
        'sob',
        'sobbing'
      ]
    },
    {
      emoji: '😭',
      words: [
        'bawl',
        'bawling',
        'ugly cry'
      ]
    },
    {
      emoji: '😤',
      words: [
        'frustrated',
        'frustrating',
        'fed up'
      ]
    },
    {
      emoji: '😠',
      words: [
        'angry',
        'anger',
        'mad',
        'upset'
      ]
    },
    {
      emoji: '😡',
      words: [
        'furious',
        'rage',
        'raging',
        'fuming'
      ]
    },
    {
      emoji: '🤬',
      words: [
        'cursing',
        'swearing',
        'cussing'
      ]
    },
    {
      emoji: '😱',
      words: [
        'scared',
        'terrified',
        'horrified',
        'shocked',
        'panic',
        'panicking'
      ]
    },
    {
      emoji: '😰',
      words: [
        'stress',
        'stressed',
        'sweaty',
        'worried sick'
      ]
    },
    {
      emoji: '😨',
      words: [
        'fear',
        'fearful',
        'afraid',
        'spooked'
      ]
    },
    {
      emoji: '😧',
      words: [
        'upset',
        'distressed',
        'shaken'
      ]
    },
    {
      emoji: '😦',
      words: [
        'gasp',
        'gasping',
        'aghast'
      ]
    },
    {
      emoji: '😲',
      words: [
        'surprised',
        'astonished',
        'astonishing'
      ]
    },
    {
      emoji: '🤯',
      words: [
        'mind blown',
        'mindblown',
        'shook'
      ]
    },
    {
      emoji: '🥳',
      words: [
        'party',
        'celebrate',
        'celebrating',
        'partytime',
        'fiesta'
      ]
    },
    {
      emoji: '😜',
      words: [
        'playful',
        'goofy',
        'silly',
        'wacky'
      ]
    },
    {
      emoji: '🤩',
      words: [
        'starstruck',
        'star struck',
        'amazed',
        'dazzled'
      ]
    },
    {
      emoji: '🤪',
      words: [
        'crazy',
        'wild',
        'bonkers',
        'bananas'
      ]
    },
    {
      emoji: '😇',
      words: [
        'pure',
        'angel',
        'halo'
      ]
    },
    {
      emoji: '🤫',
      words: [
        'secret',
        'hush',
        'quiet',
        'silence'
      ]
    },
    {
      emoji: '🤭',
      words: [
        'oops',
        'whoops',
        'oopsie'
      ]
    },
    {
      emoji: '🤥',
      words: [
        'lie',
        'lying',
        'liar'
      ]
    },
    {
      emoji: '🤢',
      words: [
        'gross',
        'ew',
        'nasty'
      ]
    },
    {
      emoji: '😈',
      words: [
        'mischief',
        'mischievous',
        'devilish'
      ]
    },
    {
      emoji: '👿',
      words: [
        'evil',
        'menace',
        'villain'
      ]
    },
    {
      emoji: '💀',
      words: [
        'dead',
        'death',
        'skull',
        'bone',
        'bones'
      ]
    },
    {
      emoji: '☠️',
      words: [
        'danger',
        'toxic',
        'poison'
      ]
    },
    {
      emoji: '👻',
      words: [
        'ghost',
        'ghosts',
        'haunted'
      ]
    },
    {
      emoji: '👽',
      words: [
        'alien',
        'aliens',
        'ufo',
        'extraterrestrial'
      ]
    },
    {
      emoji: '🤖',
      words: [
        'robot',
        'robots',
        'bot',
        'bots',
        'automation'
      ]
    },
    {
      emoji: '🎃',
      words: [
        'pumpkin',
        'pumpkins',
        'halloween'
      ]
    },
    {
      emoji: '🎄',
      words: [
        'christmas',
        'xmas',
        'tree light'
      ]
    },
    {
      emoji: '🎆',
      words: [
        'fireworks',
        'firework',
        'sparkler'
      ]
    },
    {
      emoji: '🧨',
      words: [
        'boom',
        'explode',
        'explosion'
      ]
    },
    {
      emoji: '✨',
      words: [
        'magic',
        'magical',
        'fairy'
      ]
    },
    {
      emoji: '🪄',
      words: [
        'wand',
        'spell',
        'enchant'
      ]
    },
    {
      emoji: '🧠',
      words: [
        'brain',
        'brains',
        'smart',
        'intelligent',
        'intelligence',
        'clever'
      ]
    },
    {
      emoji: '💪',
      words: [
        'strong',
        'strength',
        'muscle',
        'muscles',
        'power',
        'powerful',
        'lift',
        'lifting'
      ]
    },
    {
      emoji: '🏋️',
      words: [
        'workout',
        'workouts',
        'gym',
        'training',
        'exercise',
        'exercising'
      ]
    },
    {
      emoji: '🏃',
      words: [
        'run',
        'runs',
        'running',
        'jog',
        'jogging',
        'sprint',
        'sprinting'
      ]
    },
    {
      emoji: '🚶',
      words: [
        'walk',
        'walks',
        'walking',
        'stroll',
        'strolling'
      ]
    },
    {
      emoji: '🧘',
      words: [
        'yoga',
        'meditate',
        'meditating',
        'zen'
      ]
    },
    {
      emoji: '🧗',
      words: [
        'climb',
        'climbing',
        'ascend',
        'ascending'
      ]
    },
    {
      emoji: '🚴',
      words: [
        'bike',
        'bikes',
        'biking',
        'cycling',
        'cycle',
        'cyclist'
      ]
    },
    {
      emoji: '🏊',
      words: [
        'swim',
        'swimming',
        'swam',
        'swimmer'
      ]
    },
    {
      emoji: '🏄',
      words: [
        'surf',
        'surfs',
        'surfing',
        'surfer'
      ]
    },
    {
      emoji: '⛹️',
      words: [
        'hoop',
        'basketball',
        'dribble'
      ]
    },
    {
      emoji: '⚽',
      words: [
        'soccer',
        'football',
        'goal',
        'goals'
      ]
    },
    {
      emoji: '🏈',
      words: [
        'touchdown',
        'quarterback'
      ]
    },
    {
      emoji: '⚾',
      words: [
        'baseball',
        'pitch',
        'pitcher',
        'bat',
        'batter'
      ]
    },
    {
      emoji: '🎾',
      words: [
        'tennis',
        'serve',
        'racket'
      ]
    },
    {
      emoji: '🏐',
      words: [
        'volleyball',
        'spike',
        'block'
      ]
    },
    {
      emoji: '🥏',
      words: [
        'frisbee',
        'disc',
        'ultimate'
      ]
    },
    {
      emoji: '🥊',
      words: [
        'fight',
        'boxing',
        'punch',
        'punching'
      ]
    },
    {
      emoji: '🥋',
      words: [
        'martial',
        'karate',
        'judo',
        'taekwondo'
      ]
    },
    {
      emoji: '🎣',
      words: [
        'fish',
        'fishing',
        'angler'
      ]
    },
    {
      emoji: '🎿',
      words: [
        'ski',
        'skis',
        'skiing',
        'snowboard',
        'snowboarding'
      ]
    },
    {
      emoji: '⛳',
      words: [
        'golf',
        'golfing',
        'tee'
      ]
    },
    {
      emoji: '🚗',
      words: [
        'car',
        'cars',
        'drive',
        'driving',
        'driver'
      ]
    },
    {
      emoji: '🚕',
      words: [
        'taxi',
        'cab',
        'ride',
        'rideshare'
      ]
    },
    {
      emoji: '🚌',
      words: [
        'bus',
        'buses',
        'coach'
      ]
    },
    {
      emoji: '🚑',
      words: [
        'ambulance',
        'ems',
        'paramedic'
      ]
    },
    {
      emoji: '🚒',
      words: [
        'firetruck',
        'fire engine'
      ]
    },
    {
      emoji: '🚚',
      words: [
        'truck',
        'trucks',
        'delivery'
      ]
    },
    {
      emoji: '🚛',
      words: [
        'semi',
        'big rig',
        'hauler'
      ]
    },
    {
      emoji: '🚜',
      words: [
        'tractor',
        'tractors',
        'farm vehicle'
      ]
    },
    {
      emoji: '🏎️',
      words: [
        'racecar',
        'racing',
        'fast car'
      ]
    },
    {
      emoji: '🚓',
      words: [
        'police',
        'cop car',
        'patrol'
      ]
    },
    {
      emoji: '🚙',
      words: [
        'suv',
        'jeep',
        'crossover'
      ]
    },
    {
      emoji: '🚲',
      words: [
        'bicycle',
        'bicycles',
        'bike',
        'biking'
      ]
    },
    {
      emoji: '🛵',
      words: [
        'scooter',
        'scooters',
        'vespa',
        'moped'
      ]
    },
    {
      emoji: '🏍️',
      words: [
        'motorcycle',
        'motorcycles',
        'motorbike',
        'biker'
      ]
    },
    {
      emoji: '✈️',
      words: [
        'plane',
        'planes',
        'flight',
        'flights',
        'fly',
        'flying',
        'airport'
      ]
    },
    {
      emoji: '🚁',
      words: [
        'helicopter',
        'helicopters',
        'chopper'
      ]
    },
    {
      emoji: '🚀',
      words: [
        'rocket',
        'rockets',
        'launch',
        'blastoff'
      ]
    },
    {
      emoji: '🛸',
      words: [
        'ufo',
        'spaceship',
        'spacecraft'
      ]
    },
    {
      emoji: '🚂',
      words: [
        'train',
        'trains',
        'rail',
        'railway',
        'locomotive'
      ]
    },
    {
      emoji: '🚆',
      words: [
        'commuter rail',
        'metro',
        'subway',
        'underground'
      ]
    },
    {
      emoji: '🚇',
      words: [
        'tube',
        'lightrail'
      ]
    },
    {
      emoji: '🚊',
      words: [
        'tram',
        'streetcar'
      ]
    },
    {
      emoji: '🛳️',
      words: [
        'ship',
        'ships',
        'boat',
        'boats',
        'ferry',
        'ferries',
        'cruise'
      ]
    },
    {
      emoji: '⛴️',
      words: [
        'harbor',
        'harbour',
        'port'
      ]
    },
    {
      emoji: '🚢',
      words: [
        'sail',
        'sailing',
        'voyage'
      ]
    },
    {
      emoji: '🛶',
      words: [
        'canoe',
        'canoes',
        'kayak',
        'kayaks',
        'paddle',
        'paddling'
      ]
    },
    {
      emoji: '⚓',
      words: [
        'anchor',
        'anchored',
        'anchoring'
      ]
    },
    {
      emoji: '🚧',
      words: [
        'construction',
        'work zone',
        'detour'
      ]
    },
    {
      emoji: '🚦',
      words: [
        'traffic',
        'stoplight',
        'signal',
        'signals'
      ]
    },
    {
      emoji: '🛣️',
      words: [
        'highway',
        'road',
        'roads',
        'street',
        'streets'
      ]
    },
    {
      emoji: '🗺️',
      words: [
        'map',
        'maps',
        'journey',
        'journeys',
        'route',
        'routes'
      ]
    },
    {
      emoji: '🧭',
      words: [
        'direction',
        'directions',
        'navigate',
        'navigation'
      ]
    },
    {
      emoji: '🏙️',
      words: [
        'city',
        'cities',
        'downtown',
        'urban'
      ]
    },
    {
      emoji: '🌆',
      words: [
        'sunset',
        'sunsets',
        'twilight'
      ]
    },
    {
      emoji: '🌃',
      words: [
        'nightlife',
        'nightscape'
      ]
    },
    {
      emoji: '🏡',
      words: [
        'home',
        'homes',
        'house',
        'houses',
        'homely'
      ]
    },
    {
      emoji: '🏠',
      words: [
        'residence',
        'residential',
        'address'
      ]
    },
    {
      emoji: '🏢',
      words: [
        'office',
        'offices',
        'headquarters',
        'hq',
        'tower',
        'towers'
      ]
    },
    {
      emoji: '🏬',
      words: [
        'store',
        'stores',
        'shop',
        'shopping',
        'mall'
      ]
    },
    {
      emoji: '🏫',
      words: [
        'school',
        'schools',
        'class',
        'classes',
        'classroom'
      ]
    },
    {
      emoji: '🎓',
      words: [
        'graduate',
        'graduation',
        'degree',
        'diploma'
      ]
    },
    {
      emoji: '🏛️',
      words: [
        'government',
        'gov',
        'court',
        'courts',
        'senate',
        'parliament',
        'congress'
      ]
    },
    {
      emoji: '⚖️',
      words: [
        'law',
        'legal',
        'justice',
        'balance'
      ]
    },
    {
      emoji: '🏥',
      words: [
        'hospital',
        'hospitals',
        'clinic',
        'clinics',
        'medical'
      ]
    },
    {
      emoji: '💊',
      words: [
        'medicine',
        'medication',
        'pill',
        'pills',
        'tablet',
        'tablets'
      ]
    },
    {
      emoji: '🩺',
      words: [
        'doctor',
        'doctors',
        'physician'
      ]
    },
    {
      emoji: '👩‍⚕️',
      words: [
        'nurse',
        'nurses',
        'practitioner'
      ]
    },
    {
      emoji: '🧪',
      words: [
        'lab',
        'labs',
        'experiment',
        'science',
        'scientist',
        'research'
      ]
    },
    {
      emoji: '🧬',
      words: [
        'dna',
        'gene',
        'genes',
        'genetics'
      ]
    },
    {
      emoji: '🦠',
      words: [
        'virus',
        'viral',
        'bacteria',
        'germ',
        'germs'
      ]
    },
    {
      emoji: '💼',
      words: [
        'work',
        'working',
        'job',
        'jobs',
        'career',
        'careers',
        'briefcase'
      ]
    },
    {
      emoji: '🗂️',
      words: [
        'case',
        'cases',
        'file',
        'files',
        'folder',
        'folders'
      ]
    },
    {
      emoji: '📁',
      words: [
        'project',
        'projects',
        'initiative'
      ]
    },
    {
      emoji: '📂',
      words: [
        'archive',
        'archives',
        'records'
      ]
    },
    {
      emoji: '🗃️',
      words: [
        'storage',
        'cabinet',
        'drawer'
      ]
    },
    {
      emoji: '📅',
      words: [
        'day',
        'days',
        'week',
        'weeks',
        'month',
        'months',
        'year',
        'years',
        'calendar',
        'schedule'
      ]
    },
    {
      emoji: '🕒',
      words: [
        'hour',
        'hours',
        'minute',
        'minutes',
        'second',
        'seconds',
        'deadline',
        'timeline',
        'timing'
      ]
    },
    {
      emoji: '📈',
      words: [
        'growth',
        'increase',
        'uptrend',
        'progress',
        'improve',
        'improved',
        'improving'
      ]
    },
    {
      emoji: '📉',
      words: [
        'decline',
        'drop',
        'dropped',
        'falling',
        'downtrend'
      ]
    },
    {
      emoji: '📊',
      words: [
        'data',
        'stats',
        'statistics',
        'chart',
        'charts',
        'graph',
        'graphs'
      ]
    },
    {
      emoji: '🧾',
      words: [
        'invoice',
        'invoices',
        'bill',
        'bills',
        'billing',
        'receipt',
        'receipts'
      ]
    },
    {
      emoji: '💳',
      words: [
        'card',
        'cards',
        'credit',
        'debit',
        'payment',
        'pay',
        'pays',
        'paying'
      ]
    },
    {
      emoji: '💸',
      words: [
        'expense',
        'expenses',
        'cost',
        'costs',
        'spend',
        'spending',
        'spent'
      ]
    },
    {
      emoji: '💵',
      words: [
        'dollar',
        'dollars',
        'cash',
        'fund',
        'funds',
        'funding'
      ]
    },
    {
      emoji: '💶',
      words: [
        'euro',
        'euros'
      ]
    },
    {
      emoji: '💷',
      words: [
        'pound',
        'pounds'
      ]
    },
    {
      emoji: '💴',
      words: [
        'yen',
        'yuan'
      ]
    },
    {
      emoji: '💱',
      words: [
        'exchange',
        'forex',
        'currency'
      ]
    },
    {
      emoji: '💰',
      words: [
        'budget',
        'budgets',
        'treasury',
        'profit',
        'profits',
        'revenue',
        'revenues'
      ]
    },
    {
      emoji: '🪙',
      words: [
        'coin',
        'coins',
        'crypto',
        'bitcoin',
        'token',
        'tokens'
      ]
    },
    {
      emoji: '📦',
      words: [
        'box',
        'boxes',
        'package',
        'packages',
        'shipment',
        'shipments'
      ]
    },
    {
      emoji: '🚚',
      words: [
        'deliver',
        'delivers',
        'delivery',
        'logistics'
      ]
    },
    {
      emoji: '📮',
      words: [
        'mail',
        'post',
        'posted',
        'postal'
      ]
    },
    {
      emoji: '✉️',
      words: [
        'email',
        'emails',
        'inbox',
        'message',
        'messages',
        'messaging'
      ]
    },
    {
      emoji: '📬',
      words: [
        'deliveries',
        'arrived'
      ]
    },
    {
      emoji: '📱',
      words: [
        'phone',
        'phones',
        'mobile',
        'cell',
        'call',
        'called',
        'calling'
      ]
    },
    {
      emoji: '☎️',
      words: [
        'dial',
        'dialed',
        'hotline'
      ]
    },
    {
      emoji: '💻',
      words: [
        'computer',
        'computers',
        'laptop',
        'laptops',
        'desktop',
        'desktops'
      ]
    },
    {
      emoji: '🖥️',
      words: [
        'monitor',
        'screen',
        'display'
      ]
    },
    {
      emoji: '⌨️',
      words: [
        'keyboard',
        'typing',
        'type',
        'types'
      ]
    },
    {
      emoji: '🖱️',
      words: [
        'mouse',
        'mice',
        'click',
        'clicking'
      ]
    },
    {
      emoji: '🖲️',
      words: [
        'trackball',
        'pointer'
      ]
    },
    {
      emoji: '💽',
      words: [
        'disk',
        'disks',
        'storage'
      ]
    },
    {
      emoji: '💾',
      words: [
        'save',
        'saving',
        'saved'
      ]
    },
    {
      emoji: '💿',
      words: [
        'cd',
        'dvd'
      ]
    },
    {
      emoji: '📀',
      words: [
        'blu-ray',
        'media'
      ]
    },
    {
      emoji: '🧮',
      words: [
        'count',
        'counts',
        'counting',
        'calculate',
        'calculating',
        'calculator'
      ]
    },
    {
      emoji: '🧾',
      words: [
        'audit',
        'auditing'
      ]
    },
    {
      emoji: '🧱',
      words: [
        'build',
        'building',
        'construct',
        'construction',
        'brick',
        'bricks'
      ]
    },
    {
      emoji: '🛠️',
      words: [
        'tools',
        'tooling',
        'fix',
        'fixes',
        'fixing',
        'repair',
        'repairing',
        'patch',
        'patching'
      ]
    },
    {
      emoji: '🔧',
      words: [
        'wrench',
        'tighten',
        'adjust'
      ]
    },
    {
      emoji: '🔨',
      words: [
        'hammer',
        'hammered',
        'nail',
        'nailing'
      ]
    },
    {
      emoji: '⚒️',
      words: [
        'forge',
        'smith',
        'blacksmith'
      ]
    },
    {
      emoji: '🪚',
      words: [
        'saw',
        'saws',
        'sawing',
        'cut',
        'cuts',
        'cutting'
      ]
    },
    {
      emoji: '🪛',
      words: [
        'screwdriver',
        'screw',
        'screws',
        'screwing'
      ]
    },
    {
      emoji: '🔩',
      words: [
        'bolt',
        'bolts',
        'fastener'
      ]
    },
    {
      emoji: '⚙️',
      words: [
        'gear',
        'gears',
        'mechanism',
        'machine',
        'machines'
      ]
    },
    {
      emoji: '🧰',
      words: [
        'toolbox',
        'kit',
        'kits'
      ]
    },
    {
      emoji: '🪤',
      words: [
        'trap',
        'traps'
      ]
    },
    {
      emoji: '🚿',
      words: [
        'shower',
        'showers',
        'rinse'
      ]
    },
    {
      emoji: '🛁',
      words: [
        'bath',
        'bathtub',
        'bathe',
        'bathing'
      ]
    },
    {
      emoji: '🪥',
      words: [
        'brush',
        'brushing',
        'toothbrush'
      ]
    },
    {
      emoji: '🧴',
      words: [
        'soap',
        'lotion',
        'sunscreen'
      ]
    },
    {
      emoji: '🧻',
      words: [
        'paper',
        'tissue',
        'tissues',
        'wipe',
        'wipes'
      ]
    },
    {
      emoji: '🧼',
      words: [
        'clean',
        'cleaning',
        'washed',
        'wash',
        'washing'
      ]
    },
    {
      emoji: '🧹',
      words: [
        'broom',
        'sweep',
        'sweeping'
      ]
    },
    {
      emoji: '🧺',
      words: [
        'laundry',
        'basket',
        'baskets'
      ]
    },
    {
      emoji: '🧽',
      words: [
        'sponge',
        'wiping',
        'scrub',
        'scrubbing'
      ]
    },
    {
      emoji: '🧯',
      words: [
        'extinguisher',
        'fire safety'
      ]
    },
    {
      emoji: '🚰',
      words: [
        'tap',
        'faucet',
        'hydration'
      ]
    },
    {
      emoji: '🛎️',
      words: [
        'bell',
        'bells',
        'service',
        'concierge'
      ]
    },
    {
      emoji: '🧳',
      words: [
        'luggage',
        'bag',
        'bags',
        'suitcase',
        'suitcases'
      ]
    },
    {
      emoji: '🎒',
      words: [
        'backpack',
        'backpacks',
        'pack',
        'packing'
      ]
    },
    {
      emoji: '👓',
      words: [
        'glasses',
        'spectacles',
        'frames'
      ]
    },
    {
      emoji: '🕶️',
      words: [
        'sunglasses',
        'shades'
      ]
    },
    {
      emoji: '👔',
      words: [
        'tie',
        'ties',
        'formal',
        'businesswear'
      ]
    },
    {
      emoji: '👕',
      words: [
        'shirt',
        'shirts',
        'tshirt',
        'tees'
      ]
    },
    {
      emoji: '👗',
      words: [
        'dress',
        'dresses',
        'gown',
        'gowns'
      ]
    },
    {
      emoji: '👖',
      words: [
        'jeans',
        'pants',
        'trousers'
      ]
    },
    {
      emoji: '👚',
      words: [
        'blouse',
        'top',
        'tops'
      ]
    },
    {
      emoji: '👘',
      words: [
        'kimono',
        'robes'
      ]
    },
    {
      emoji: '🧥',
      words: [
        'coat',
        'coats',
        'jacket',
        'jackets'
      ]
    },
    {
      emoji: '🧢',
      words: [
        'cap',
        'caps',
        'hat',
        'hats',
        'beanie'
      ]
    },
    {
      emoji: '👑',
      words: [
        'queen',
        'king',
        'crown',
        'royal',
        'royalty'
      ]
    },
    {
      emoji: '🕴️',
      words: [
        'agent',
        'spy',
        'secret agent'
      ]
    },
    {
      emoji: '🧍',
      words: [
        'person',
        'people',
        'individual',
        'individuals',
        'someone',
        'somebody',
        'everyone',
        'everybody'
      ]
    },
    {
      emoji: '🧑‍🤝‍🧑',
      words: [
        'team',
        'teams',
        'group',
        'groups',
        'crew',
        'squad',
        'together',
        'collab',
        'collaboration'
      ]
    },
    {
      emoji: '👥',
      words: [
        'audience',
        'crowd',
        'followers'
      ]
    },
    {
      emoji: '👨‍👩‍👧‍👦',
      words: [
        'family',
        'families',
        'parents',
        'kids',
        'children',
        'relatives'
      ]
    },
    {
      emoji: '🤝',
      words: [
        'deal',
        'deals',
        'handshake',
        'agreement',
        'agree',
        'agreed',
        'ally',
        'alliance'
      ]
    },
    {
      emoji: '🙏',
      words: [
        'please',
        'prayer',
        'praying',
        'bless',
        'blessing'
      ]
    },
    {
      emoji: '🤲',
      words: [
        'support',
        'supporting',
        'give',
        'giving',
        'donate',
        'donation'
      ]
    },
    {
      emoji: '👏',
      words: [
        'clap',
        'claps',
        'clapping',
        'applause',
        'cheer',
        'cheers',
        'cheering'
      ]
    },
    {
      emoji: '👍',
      words: [
        'good',
        'great',
        'nice',
        'approved',
        'approve',
        'like',
        'liked',
        'liking'
      ]
    },
    {
      emoji: '👎',
      words: [
        'bad',
        'dislike',
        'disliked',
        'reject',
        'rejected'
      ]
    },
    {
      emoji: '🙌',
      words: [
        'hooray',
        'yay',
        'praise',
        'uplifted'
      ]
    },
    {
      emoji: '💬',
      words: [
        'talk',
        'talking',
        'speak',
        'speaking',
        'chat',
        'chatting',
        'dialogue',
        'conversation',
        'discuss',
        'discussion'
      ]
    },
    {
      emoji: '🗣️',
      words: [
        'say',
        'says',
        'said',
        'voice',
        'voices'
      ]
    },
    {
      emoji: '🔊',
      words: [
        'loud',
        'volume',
        'announce',
        'announcement'
      ]
    },
    {
      emoji: '🔇',
      words: [
        'mute',
        'muted',
        'silence',
        'silent'
      ]
    },
    {
      emoji: '📝',
      words: [
        'note',
        'notes',
        'noted',
        'notebook',
        'document',
        'documents',
        'doc',
        'docs'
      ]
    },
    {
      emoji: '✏️',
      words: [
        'edit',
        'edits',
        'editing',
        'draft',
        'drafting'
      ]
    },
    {
      emoji: '📌',
      words: [
        'pin',
        'pinned',
        'pinning',
        'important'
      ]
    },
    {
      emoji: '📍',
      words: [
        'location',
        'locations',
        'place',
        'places',
        'spot',
        'spots'
      ]
    },
    {
      emoji: '📎',
      words: [
        'attachment',
        'attached',
        'attach',
        'paperclip'
      ]
    },
    {
      emoji: '🔗',
      words: [
        'link',
        'links',
        'linked',
        'connect',
        'connection',
        'connected'
      ]
    },
    {
      emoji: '🪝',
      words: [
        'hook',
        'hooks',
        'hooked'
      ]
    },
    {
      emoji: '🗝️',
      words: [
        'key',
        'keys',
        'unlock',
        'unlocking',
        'access'
      ]
    },
    {
      emoji: '🔐',
      words: [
        'secure',
        'secured',
        'security',
        'locked',
        'lock',
        'locking'
      ]
    },
    {
      emoji: '🔒',
      words: [
        'password',
        'passcode',
        'credentials'
      ]
    },
    {
      emoji: '🧷',
      words: [
        'safe',
        'safety',
        'safeguard'
      ]
    },
    {
      emoji: '🧨',
      words: [
        'risk',
        'risks',
        'risky',
        'hazard',
        'hazards'
      ]
    },
    {
      emoji: '🚨',
      words: [
        'alert',
        'alerts',
        'warning',
        'warnings',
        'urgent',
        'urgency'
      ]
    },
    {
      emoji: '❗',
      words: [
        'important',
        'priority',
        'critical'
      ]
    },
    {
      emoji: '❓',
      words: [
        'question',
        'questions',
        'ask',
        'asks',
        'asking'
      ]
    },
    {
      emoji: '❕',
      words: [
        'note',
        'reminder',
        'remember'
      ]
    },
    {
      emoji: '❔',
      words: [
        'curious',
        'wonder'
      ]
    },
    {
      emoji: '⚠️',
      words: [
        'issue',
        'issues',
        'problem',
        'problems',
        'bug',
        'bugs'
      ]
    },
    {
      emoji: '🚫',
      words: [
        'blocked',
        'block',
        'ban',
        'banned',
        'deny',
        'denied'
      ]
    },
    {
      emoji: '⛔',
      words: [
        'stop',
        'stopped',
        'halt',
        'halted'
      ]
    },
    {
      emoji: '🔄',
      words: [
        'iterate',
        'iteration',
        'loop',
        'loops',
        'retry',
        'retrying',
        'refresh',
        'refreshing'
      ]
    },
    {
      emoji: '🔁',
      words: [
        'repeat',
        'repeating',
        'rerun'
      ]
    },
    {
      emoji: '🔂',
      words: [
        'again',
        'redo',
        'redoing'
      ]
    },
    {
      emoji: '▶️',
      words: [
        'start',
        'starts',
        'starting',
        'play',
        'playing'
      ]
    },
    {
      emoji: '⏸️',
      words: [
        'pause',
        'paused',
        'pausing'
      ]
    },
    {
      emoji: '⏹️',
      words: [
        'stopper',
        'stopping'
      ]
    },
    {
      emoji: '⏯️',
      words: [
        'resume',
        'resumed',
        'resuming'
      ]
    },
    {
      emoji: '⏭️',
      words: [
        'next',
        'skip',
        'skipping'
      ]
    },
    {
      emoji: '⏮️',
      words: [
        'previous',
        'back',
        'rewind',
        'rewinding'
      ]
    },
    {
      emoji: '⏩',
      words: [
        'fast',
        'faster',
        'fastest',
        'speed',
        'speedup'
      ]
    },
    {
      emoji: '⏪',
      words: [
        'rewind',
        'rewound'
      ]
    },
    {
      emoji: '⏫',
      words: [
        'boost',
        'elevate',
        'elevated',
        'upgrade'
      ]
    },
    {
      emoji: '⏬',
      words: [
        'downgrade',
        'lower',
        'lowered'
      ]
    },
    {
      emoji: '🔼',
      words: [
        'increase',
        'increments',
        'up',
        'raise',
        'raised'
      ]
    },
    {
      emoji: '🔽',
      words: [
        'decrease',
        'decreased',
        'down',
        'drop',
        'dropped'
      ]
    },
    {
      emoji: '🎯',
      words: [
        'goal',
        'goals',
        'target',
        'targets',
        'aim',
        'aims',
        'objective',
        'objectives'
      ]
    },
    {
      emoji: '🏁',
      words: [
        'finish',
        'finished',
        'done',
        'completed',
        'complete',
        'completion'
      ]
    },
    {
      emoji: '🚀',
      words: [
        'launch',
        'launched',
        'launching',
        'ship',
        'shipping',
        'deploy',
        'deploying'
      ]
    },
    {
      emoji: '🧗',
      words: [
        'challenge',
        'challenging',
        'tackle',
        'tackling'
      ]
    },
    {
      emoji: '🎢',
      words: [
        'adventure',
        'journey',
        'rollercoaster'
      ]
    },
    {
      emoji: '🧩',
      words: [
        'puzzle',
        'problem-solving',
        'riddle'
      ]
    },
    {
      emoji: '🧠',
      words: [
        'think',
        'thought',
        'thoughts',
        'mind',
        'brains'
      ]
    },
    {
      emoji: '💡',
      words: [
        'idea',
        'ideas',
        'innovate',
        'innovating',
        'innovation'
      ]
    },
    {
      emoji: '🛸',
      words: [
        'future',
        'futuristic',
        'sci-fi'
      ]
    },
    {
      emoji: '🎮',
      words: [
        'game',
        'games',
        'gaming',
        'player',
        'players',
        'play'
      ]
    },
    {
      emoji: '🕹️',
      words: [
        'controller',
        'joystick',
        'arcade'
      ]
    },
    {
      emoji: '📺',
      words: [
        'tv',
        'television',
        'show',
        'shows',
        'series'
      ]
    },
    {
      emoji: '📻',
      words: [
        'radio',
        'broadcast',
        'broadcasting'
      ]
    },
    {
      emoji: '🎙️',
      words: [
        'podcast',
        'podcasts',
        'recording',
        'record'
      ]
    },
    {
      emoji: '🎧',
      words: [
        'music',
        'songs',
        'listen',
        'listening',
        'headphones'
      ]
    },
    {
      emoji: '🎼',
      words: [
        'melody',
        'tune',
        'tunes'
      ]
    },
    {
      emoji: '🎤',
      words: [
        'sing',
        'singing',
        'singer',
        'karaoke'
      ]
    },
    {
      emoji: '🎹',
      words: [
        'piano',
        'keyboard',
        'keys'
      ]
    },
    {
      emoji: '🥁',
      words: [
        'drum',
        'drums',
        'drumming'
      ]
    },
    {
      emoji: '🎷',
      words: [
        'sax',
        'saxophone',
        'jazz'
      ]
    },
    {
      emoji: '🎺',
      words: [
        'trumpet',
        'brass'
      ]
    },
    {
      emoji: '🎸',
      words: [
        'guitar',
        'guitars',
        'guitarist',
        'rock'
      ]
    },
    {
      emoji: '🎻',
      words: [
        'violin',
        'strings'
      ]
    },
    {
      emoji: '🎬',
      words: [
        'movie',
        'movies',
        'film',
        'films',
        'cinema'
      ]
    },
    {
      emoji: '🎥',
      words: [
        'video',
        'videos',
        'record',
        'recorded',
        'recording'
      ]
    },
    {
      emoji: '📸',
      words: [
        'photo',
        'photos',
        'picture',
        'pictures',
        'snapshot',
        'snapshots'
      ]
    },
    {
      emoji: '📷',
      words: [
        'camera',
        'cameras',
        'shoot',
        'shooting'
      ]
    }
  ];

  const emojiMap = { ...baseMappings };
  groupedMappings.forEach(group => {
    group.words.forEach(word => {
      emojiMap[word] = group.emoji;
    });
  });

  window.__meetMojiEmojiMap = emojiMap;
  console.debug('[MeetMoji] Emoji map entries:', Object.keys(emojiMap).length);
})();
