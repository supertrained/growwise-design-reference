
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { 
  Sparkles, 
  RefreshCw, 
  Droplets, 
  Sun, 
  Eye,
  ChevronDown,
  ChevronUp,
  Star,
  Home,
  Calendar,
  MapPin,
  Thermometer,
  Wind,
  Info
} from 'lucide-react';
import { usePlantLibrary } from '@/hooks/usePlantLibrary';
import { useDashboardData } from '@/hooks/useDashboardData';
import LazyImage from '@/components/common/LazyImage';

interface PlantOfTheWeekCardProps {}

type PlantRow = {
  plant_id: number;
  common_name: string;
  scientific_name: string | null;
  default_image: string | null;
  lifecycle_category?: string | null;
  light_preferred?: string | null;
};

const PlantOfTheWeekCard = ({}: PlantOfTheWeekCardProps) => {
  const navigate = useNavigate();
  const { plantLibrary, isLoading } = usePlantLibrary();
  const { spaces } = useDashboardData();
  const [featuredPlant, setFeaturedPlant] = useState<PlantRow | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [topFacts, setTopFacts] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);

  // Collection of plant facts organized by categories with emojis
  const plantFacts = {
    airPurifying: [
      "🌿 This plant can help purify the air in your home by removing toxins!",
      "🧪 NASA studies show this plant removes harmful chemicals from indoor air.",
      "🌙 This plant produces oxygen at night, making it perfect for bedrooms."
    ],
    medicinal: [
      "⚕️ Some varieties of this plant have been used in traditional medicine for centuries.",
      "🏺 Ancient civilizations valued this plant for its healing properties.",
      "💊 This plant contains natural compounds that may have health benefits."
    ],
    longevity: [
      "⏰ With proper care, this plant can live for decades!",
      "🎂 Some specimens of this plant have been known to live over 100 years.",
      "👨‍👩‍👧‍👦 This plant can be passed down through generations with proper care."
    ],
    seasonal: [
      "🍂 This plant's leaves change color with the seasons, creating beautiful displays.",
      "🌸 The flowers of this plant bloom at specific times of year in stunning colors.",
      "🔄 This plant shows different characteristics throughout the seasons."
    ],
    stress: [
      "😌 Studies show this plant can help reduce stress and improve mood.",
      "🧘‍♀️ Having this plant nearby can lower cortisol levels and promote relaxation.",
      "💚 This plant's presence has been linked to improved mental wellbeing."
    ],
    pollinators: [
      "🐝 This plant attracts beneficial pollinators like bees and butterflies to gardens.",
      "🍯 The flowers provide essential nectar for local wildlife.",
      "🦋 This plant supports biodiversity by feeding beneficial insects."
    ],
    adaptable: [
      "💪 This plant can grow in almost any lighting condition!",
      "🌱 Remarkably adaptable, this plant thrives in various environments.",
      "🛡️ This plant is known for its resilience and adaptability."
    ],
    flowering: [
      "🌺 This plant produces flowers that bloom in spectacular displays.",
      "🎭 The blooming period creates a stunning visual show in your garden.",
      "🌸 This plant's flowers are known for their unique beauty and fragrance."
    ],
    pest: [
      "🚫 This plant has natural pest-repelling properties.",
      "🛡️ Growing this plant can help deter unwanted insects from your garden.",
      "🤝 This plant acts as a natural companion, protecting other plants."
    ],
    propagation: [
      "✂️ This plant can be easily propagated from cuttings!",
      "🌱 You can create new plants by simply rooting pieces of this one.",
      "🎁 This plant is perfect for sharing with friends through easy propagation."
    ]
  };

  const getRandomFacts = () => {
    const factCategories = Object.values(plantFacts);
    const selectedFacts: string[] = [];
    
    // Get 3 random facts from different categories
    const shuffledCategories = [...factCategories].sort(() => Math.random() - 0.5);
    
    for (let i = 0; i < Math.min(3, shuffledCategories.length); i++) {
      const category = shuffledCategories[i];
      const randomFact = category[Math.floor(Math.random() * category.length)];
      selectedFacts.push(randomFact);
    }
    
    return selectedFacts;
  };

  const getRandomPlant = () => {
    if (plantLibrary.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * plantLibrary.length);
    return plantLibrary[randomIndex];
  };

  const getSuitableSpaces = () => {
    if (!spaces || !featuredPlant) return [];
    
    // Simple logic to determine suitable spaces based on plant requirements
    return spaces.filter(space => {
      const pref = (featuredPlant.light_preferred || '').toLowerCase();
      const plantNeedsFullSun = pref.includes('full sun');
      const plantNeedsPartShade = pref.includes('part shade') || pref.includes('partial shade');
      const plantNeedsShade = pref.includes('shade');
      
      // If outdoor space, check if sunlight requirements match
      if (!space.is_indoor) {
        const summerSunHours = space.light_distribution?.summer?.full_sun_hours || 0;
        if (plantNeedsFullSun && summerSunHours >= 6) return true;
        if (plantNeedsPartShade && summerSunHours >= 3 && summerSunHours < 6) return true;
        if (plantNeedsShade && summerSunHours < 3) return true;
      }
      
      // For indoor spaces, most plants can adapt
      if (space.is_indoor) return true;
      
      return false;
    });
  };

  const getPlantingAdvice = () => {
    const currentMonth = new Date().getMonth();
    const isSpring = currentMonth >= 2 && currentMonth <= 4;
    const isSummer = currentMonth >= 5 && currentMonth <= 7;
    const isFall = currentMonth >= 8 && currentMonth <= 10;
    const isWinter = currentMonth >= 11 || currentMonth <= 1;

    if (featuredPlant?.lifecycle_category === 'annual') {
      if (isSpring) return "Perfect timing! Spring is ideal for starting annuals.";
      if (isSummer) return "You can still plant now, but provide extra water during hot days.";
      if (isFall) return "Consider waiting until spring for best results.";
      return "Wait for spring to plant this annual.";
    }
    
    if (featuredPlant?.lifecycle_category === 'perennial') {
      if (isSpring || isFall) return "Great timing! Fall and spring are perfect for perennials.";
      if (isSummer) return "Can be planted now with extra care and watering.";
      return "Wait for spring for easier establishment.";
    }
    
    return "Can be planted year-round indoors, or outdoors during appropriate seasons.";
  };

  const getWhatPlantIsKnownFor = () => {
    if (!featuredPlant) return "This remarkable plant has many unique qualities.";
    
    const plantName = featuredPlant.common_name.toLowerCase();
    
    // Generate description based on plant characteristics
    if (plantName.includes('rose')) return "Known for its romantic beauty, intoxicating fragrance, and symbol of love across cultures.";
    if (plantName.includes('tomato')) return "Famous for its juicy, flavorful fruits that are essential in cuisines worldwide.";
    if (plantName.includes('mint')) return "Celebrated for its refreshing aroma, cooling properties, and culinary versatility.";
    if (plantName.includes('lavender')) return "Renowned for its calming fragrance, beautiful purple flowers, and therapeutic properties.";
    if (plantName.includes('basil')) return "Prized for its aromatic leaves, essential role in Mediterranean cooking, and pest-repelling qualities.";
    if (plantName.includes('sunflower')) return "Famous for its giant cheerful blooms that follow the sun and nutritious seeds.";
    if (plantName.includes('cactus')) return "Known for remarkable water storage abilities and stunning, resilient desert adaptations.";
    if (plantName.includes('fern')) return "Celebrated for its delicate, intricate fronds and ancient evolutionary heritage.";
    
    // Generic response based on lifecycle
    if (featuredPlant.lifecycle_category === 'annual') return "Known for being a fast-growing plant that provides beautiful displays in a single season.";
    if (featuredPlant.lifecycle_category === 'perennial') return "Appreciated for returning year after year, providing lasting beauty and value.";
    return "Renowned among gardeners for its unique beauty and rewarding growing characteristics.";
  };

  const getFruitVegetableDescription = () => {
    if (!featuredPlant) return null;
    
    const plantName = featuredPlant.common_name.toLowerCase();
    
    if (plantName.includes('tomato')) return "🍅 Produces juicy, red fruits with a perfect balance of sweetness and acidity. Fresh tomatoes have a bright, garden-fresh flavor.";
    if (plantName.includes('pepper')) return "🌶️ Bears colorful fruits ranging from sweet bell shapes to fiery hot varieties, each with distinct heat levels and flavors.";
    if (plantName.includes('cucumber')) return "🥒 Grows crisp, refreshing fruits with cool, clean taste perfect for salads and summer dishes.";
    if (plantName.includes('strawberry')) return "🍓 Produces sweet, juicy red berries with tiny seeds on the outside and an irresistible summer flavor.";
    if (plantName.includes('blueberry')) return "🫐 Yields small, round berries with a burst of sweet-tart flavor and beautiful blue color.";
    if (plantName.includes('apple')) return "🍎 Develops crisp, sweet fruits that can range from tart to honey-sweet depending on the variety.";
    if (plantName.includes('lemon')) return "🍋 Produces bright yellow, oval fruits with intensely sour juice and aromatic zest.";
    if (plantName.includes('grape')) return "🍇 Bears clusters of sweet, juicy fruits perfect for eating fresh or making into wine.";
    
    return null;
  };

  const getFlowerDescription = () => {
    if (!featuredPlant) return null;
    
    const plantName = featuredPlant.common_name.toLowerCase();
    
    if (plantName.includes('rose')) return "🌹 Stunning layered petals in vibrant colors from deep red to pale pink, with an enchanting fragrance that fills the air.";
    if (plantName.includes('lavender')) return "💜 Delicate purple flower spikes that release a calming, sweet fragrance beloved by bees and humans alike.";
    if (plantName.includes('sunflower')) return "🌻 Massive golden-yellow blooms with dark centers that can grow up to 12 inches across, always turning to face the sun.";
    if (plantName.includes('tulip')) return "🌷 Elegant cup-shaped blooms in a rainbow of colors, standing tall on sturdy stems as spring's herald.";
    if (plantName.includes('daisy')) return "🌼 Cheerful white petals radiating from bright yellow centers, creating classic, simple beauty.";
    if (plantName.includes('orchid')) return "🌺 Exotic, intricate blooms with unique shapes and patterns, often in stunning purples, whites, and pinks.";
    if (plantName.includes('lily')) return "🌸 Large, trumpet-shaped flowers in bold colors with dramatic petals and prominent stamens.";
    if (plantName.includes('marigold')) return "🧡 Bright orange and yellow ruffled blooms that add vibrant color and help deter garden pests.";
    
    // Generic flowering description
    return "🌸 Produces beautiful seasonal blooms that add color and attract beneficial pollinators to your garden.";
  };

  const selectNewPlant = async () => {
    setIsRefreshing(true);
    
    // Add a small delay for better UX
    setTimeout(() => {
      const newPlant = getRandomPlant();
      if (newPlant) {
        setFeaturedPlant(newPlant);
        setTopFacts(getRandomFacts());
      }
      setIsRefreshing(false);
    }, 500);
  };

  useEffect(() => {
    if (plantLibrary.length > 0 && !featuredPlant) {
      selectNewPlant();
    }
  }, [plantLibrary, featuredPlant]);

  if (isLoading || !featuredPlant) {
    return (
      <Card className="border-2 border-emerald-100 bg-gradient-to-br from-emerald-50 to-green-50 overflow-hidden">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-6 w-6 bg-emerald-200 rounded-full animate-pulse" />
            <div className="h-6 w-32 bg-emerald-200 rounded animate-pulse" />
          </div>
          <div className="flex gap-4">
            <div className="w-24 h-24 bg-gray-200 rounded-xl animate-pulse" />
            <div className="flex-1 space-y-3">
              <div className="h-6 w-3/4 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-1/2 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="bg-white border border-gray-200 overflow-hidden">
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <h3 className="text-lg font-semibold text-gray-900">
              Plant of the Week
            </h3>
          </div>
          <Button 
            onClick={selectNewPlant}
            disabled={isRefreshing}
            variant="ghost"
            size="sm"
            className="text-gray-600 hover:text-emerald-600"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        {/* Main Content */}
        <div className="space-y-3">
          {/* Plant Image - Bigger and Focal Point */}
          <div className="flex justify-center">
            <div className="w-48 h-48 rounded-lg overflow-hidden bg-gray-100">
              <LazyImage
                src={featuredPlant.default_image || '/placeholder.svg'}
                alt={featuredPlant.common_name}
                className="w-full h-full object-cover"
                fallbackSrc="/placeholder.svg"
              />
            </div>
          </div>
          
          {/* Plant Names */}
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-900 mb-1">
              {featuredPlant.common_name}
            </h4>
            <p className="text-sm text-gray-600 italic">
              {featuredPlant.scientific_name}
            </p>
          </div>

          {/* Fun Facts */}
          <div className="space-y-2">
            <h5 className="font-medium text-gray-900 text-sm">Fun Facts</h5>
            {topFacts && topFacts.length > 0 ? topFacts.map((fact, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <span className="text-sm font-semibold text-emerald-600 mt-0.5 flex-shrink-0">
                    {index + 1}.
                  </span>
                  <p className="text-sm text-gray-700">{fact}</p>
                </div>
              </div>
            )) : (
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-start gap-2">
                  <Eye className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">Loading plant facts...</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Expandable Learn More Section */}
        <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
          <CollapsibleTrigger asChild>
            <Button 
              variant="outline" 
              size="sm"
              className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-100 transition-all duration-200"
            >
              Learn More About This Plant
              {isExpanded ? (
                <ChevronUp className="h-3 w-3 ml-2" />
              ) : (
                <ChevronDown className="h-3 w-3 ml-2" />
              )}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-3 mt-2">
            {/* What the Plant is Known For */}
            <div className="bg-amber-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Info className="h-4 w-4 text-amber-600" />
                <h6 className="font-semibold text-amber-800 text-sm">What It's Known For</h6>
              </div>
              <p className="text-sm text-amber-700">{getWhatPlantIsKnownFor()}</p>
            </div>

            {/* Fruit/Vegetable Description */}
            {getFruitVegetableDescription() && (
              <div className="bg-orange-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-orange-600 font-medium text-sm">🍅</span>
                  <h6 className="font-semibold text-orange-800 text-sm">Fruits & Taste</h6>
                </div>
                <p className="text-sm text-orange-700">{getFruitVegetableDescription()}</p>
              </div>
            )}

            {/* Flower Description */}
            {getFlowerDescription() && (
              <div className="bg-pink-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-pink-600 font-medium text-sm">🌸</span>
                  <h6 className="font-semibold text-pink-800 text-sm">Flowers & Colors</h6>
                </div>
                <p className="text-sm text-pink-700">{getFlowerDescription()}</p>
              </div>
            )}

            {/* When to Plant */}
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-4 w-4 text-blue-600" />
                <h6 className="font-semibold text-blue-800 text-sm">When to Plant</h6>
              </div>
              <p className="text-sm text-blue-700">{getPlantingAdvice()}</p>
            </div>

            {/* Where to Plant */}
            <div className="bg-green-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="h-4 w-4 text-green-600" />
                <h6 className="font-semibold text-green-800 text-sm">Where to Plant</h6>
              </div>
              {(() => {
                const suitableSpaces = getSuitableSpaces();
                return suitableSpaces.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-sm text-green-700">Perfect for these spaces in your garden:</p>
                    <div className="flex flex-wrap gap-1">
                      {suitableSpaces.slice(0, 3).map((space) => (
                        <span key={space.id} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                          {space.name}
                        </span>
                      ))}
                      {suitableSpaces.length > 3 && (
                        <span className="text-xs text-green-600">+{suitableSpaces.length - 3} more</span>
                      )}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-green-700">
                    This adaptable plant works well in most garden spaces with proper care.
                  </p>
                );
              })()}
            </div>

            {/* Why Plant It */}
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-2">
                <Star className="h-4 w-4 text-purple-600" />
                <h6 className="font-semibold text-purple-800 text-sm">Why Choose This Plant</h6>
              </div>
              <p className="text-sm text-purple-700">
                {featuredPlant.lifecycle_category === 'annual' ? 
                  'Perfect for seasonal variety! This plant provides beautiful displays and can be changed up each growing season.' :
                  featuredPlant.lifecycle_category === 'perennial' ?
                  'Great long-term investment! This plant will return year after year, providing lasting beauty and value.' :
                  'A wonderful choice that will reward your gardening efforts with beautiful growth and unique characteristics.'
                }
              </p>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </Card>
  );
};

export default PlantOfTheWeekCard;
