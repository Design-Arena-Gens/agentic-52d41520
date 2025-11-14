import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Symulacja generowania reklam z logiką agenta
    const adResult = generateAdCampaign(data);

    // Symulacja opóźnienia API
    await new Promise(resolve => setTimeout(resolve, 1500));

    return NextResponse.json(adResult);
  } catch (error) {
    console.error('Error generating ad:', error);
    return NextResponse.json(
      { error: 'Failed to generate ad' },
      { status: 500 }
    );
  }
}

function generateAdCampaign(formData: any) {
  const {
    productType,
    material,
    style,
    targetAudience,
    budget,
    uniqueFeatures,
    includePrice,
    priceRange,
    location,
    seasonalFocus
  } = formData;

  // Analiza grupy docelowej
  const audienceInsights = getAudienceInsights(targetAudience);

  // Generowanie wariantów reklam dla różnych platform
  const variants = [
    generateGoogleAd(formData, audienceInsights),
    generateFacebookAd(formData, audienceInsights),
    generateInstagramAd(formData, audienceInsights),
    generateLinkedInAd(formData, audienceInsights)
  ];

  // Strategia kampanii
  const strategy = generateStrategy(formData, audienceInsights);

  return {
    variants,
    targetAudience: audienceInsights.description,
    strategy
  };
}

function getAudienceInsights(targetAudience: string) {
  const insights: any = {
    'właściciele domów': {
      description: 'Osoby 35-60 lat, posiadające domy z ogrodami, zainteresowane inwestycją w trwałe meble ogrodowe wysokiej jakości',
      painPoints: ['trwałość', 'jakość wykonania', 'odporność na warunki atmosferyczne'],
      motivations: ['poprawa estetyki ogrodu', 'zwiększenie wartości nieruchomości', 'komfort wypoczynku'],
      platforms: ['Google Search', 'Facebook', 'Instagram']
    },
    'młode rodziny': {
      description: 'Rodziny z dziećmi, wiek 28-45 lat, poszukujące funkcjonalnych i bezpiecznych mebli do przestrzeni rodzinnej',
      painPoints: ['bezpieczeństwo', 'funkcjonalność', 'stosunek ceny do jakości'],
      motivations: ['stworzenie przestrzeni rodzinnej', 'bezpieczne materiały', 'praktyczność'],
      platforms: ['Facebook', 'Instagram', 'Google Search']
    },
    'seniorzy': {
      description: 'Osoby 60+, ceniące wygodę, tradycyjne wykonanie i łatwość w utrzymaniu',
      painPoints: ['wygoda', 'łatwość obsługi', 'tradycyjna jakość'],
      motivations: ['komfort wypoczynku', 'polska produkcja', 'sprawdzona jakość'],
      platforms: ['Facebook', 'Google Search']
    },
    'restauracje': {
      description: 'Właściciele lokali gastronomicznych szukający trwałych mebli do ogródków gastronomicznych',
      painPoints: ['trwałość komercyjna', 'estetyka', 'łatwość czyszczenia'],
      motivations: ['przyciągnięcie klientów', 'zwiększenie miejsc', 'wizerunek lokalu'],
      platforms: ['Google Search', 'LinkedIn', 'Facebook']
    },
    'hotele': {
      description: 'Zarządzający hotelami i pensjonatami, inwestujący w wyposażenie przestrzeni zewnętrznych',
      painPoints: ['trwałość', 'design', 'spójność stylistyczna'],
      motivations: ['zadowolenie gości', 'profesjonalny wizerunek', 'inwestycja długoterminowa'],
      platforms: ['LinkedIn', 'Google Search', 'Facebook']
    },
    'premium': {
      description: 'Klienci o wysokich wymaganiach, szukający ekskluzywnych, designerskich mebli ogrodowych',
      painPoints: ['unikalność', 'najwyższa jakość', 'prestiż'],
      motivations: ['ekskluzywność', 'wyróżnienie się', 'inwestycja w luksus'],
      platforms: ['Instagram', 'Facebook', 'Google Search']
    }
  };

  return insights[targetAudience] || insights['właściciele domów'];
}

function generateGoogleAd(formData: any, insights: any) {
  const { productType, material, style, includePrice, priceRange, location, uniqueFeatures } = formData;

  const productNames: any = {
    'stół': 'Stół Ogrodowy',
    'krzesło': 'Krzesło Ogrodowe',
    'ławka': 'Ławka Ogrodowa',
    'leżak': 'Leżak',
    'huśtawka': 'Huśtawka Ogrodowa',
    'zestaw': 'Zestaw Mebli Ogrodowych',
    'pergola': 'Pergola',
    'altana': 'Altana Ogrodowa'
  };

  const materialNames: any = {
    'drewno': 'z Drewna',
    'drewno-egzotyczne': 'z Drewna Egzotycznego',
    'sosna': 'z Sosny',
    'dąb': 'Dębowy',
    'akacja': 'z Akacji',
    'bambus': 'Bambusowy',
    'teak': 'Teakowy'
  };

  const product = productNames[productType] || 'Meble Ogrodowe';
  const materialDesc = materialNames[material] || '';
  const priceText = includePrice && priceRange ? ` ${priceRange}` : '';
  const locationText = location ? ` - ${location}` : '';

  const headlines = [
    `${product} ${materialDesc}${priceText}`,
    `${style.charAt(0).toUpperCase() + style.slice(1)} ${product} Premium`,
    `Meble Ogrodowe ${materialDesc}${locationText}`
  ];

  const description = `${product} ${materialDesc} w stylu ${style}. ${uniqueFeatures ? uniqueFeatures + '. ' : ''}Wysoka jakość wykonania, odporność na warunki atmosferyczne. ${includePrice && priceRange ? 'Cena: ' + priceRange + '. ' : ''}Szybka dostawa${location ? ' - ' + location : ''}. Sprawdź ofertę!`;

  const keywords = [
    `${productType} ogrodowy`,
    `meble ogrodowe ${material}`,
    `${style} meble ogrodowe`,
    `${productType} ${material}`,
    'meble do ogrodu',
    'stolarka ogrodowa',
    `${productType} drewniany`,
    location ? `meble ogrodowe ${location}` : 'meble ogrodowe polska'
  ];

  return {
    platform: 'Google Ads',
    headline: headlines[0],
    description,
    cta: 'Zobacz Ofertę i Zamów Teraz',
    keywords
  };
}

function generateFacebookAd(formData: any, insights: any) {
  const { productType, material, style, seasonalFocus, uniqueFeatures, includePrice, priceRange } = formData;

  const seasonalText = seasonalFocus ? '🌞 Idealne na nadchodzący sezon! ' : '';
  const priceText = includePrice && priceRange ? `Cena: ${priceRange}. ` : '';

  const emotionalHooks: any = {
    'klasyczny': 'Ponadczasowa elegancja',
    'nowoczesny': 'Nowoczesny design',
    'rustykalny': 'Ciepło i autentyczność',
    'skandynawski': 'Minimalizm i funkcjonalność',
    'minimalistyczny': 'Prosta elegancja',
    'luksusowy': 'Ekskluzywny luksus'
  };

  const hook = emotionalHooks[style] || 'Wyjątkowa jakość';

  const headline = `${hook} - ${productType.charAt(0).toUpperCase() + productType.slice(1)} Ogrodowy z ${material}`;

  const description = `${seasonalText}Zamień swój ogród w prawdziwą oazę relaksu! 🌿 ${hook} spotyka się z mistrzostwem stolarskim. Nasze ${productType === 'zestaw' ? 'zestawy' : productType + 'y'} wykonane z najwyższej jakości ${material} to połączenie trwałości i estetyki. ${uniqueFeatures ? '✨ ' + uniqueFeatures + '. ' : ''}${priceText}Każdy element to ręczna praca doświadczonych stolarzy. Stwórz wymarzoną przestrzeń dla siebie i rodziny!`;

  const keywords = [
    `meble ogrodowe ${material}`,
    `${productType} do ogrodu`,
    'design ogrodowy',
    `${style} meble`,
    'wyposażenie ogrodu',
    'meble outdoor',
    'stolarka meblowa'
  ];

  return {
    platform: 'Facebook Ads',
    headline,
    description,
    cta: '🛒 Kup Teraz | 📞 Zamów Wycenę',
    keywords
  };
}

function generateInstagramAd(formData: any, insights: any) {
  const { productType, material, style, seasonalFocus, uniqueFeatures } = formData;

  const emojis: any = {
    'stół': '🪵',
    'krzesło': '🪑',
    'ławka': '🌳',
    'leżak': '🏖️',
    'huśtawka': '🌿',
    'zestaw': '✨',
    'pergola': '🏡',
    'altana': '🌺'
  };

  const emoji = emojis[productType] || '🌿';

  const headline = `${emoji} ${style.charAt(0).toUpperCase() + style.slice(1)} ${productType} z ${material}`;

  const description = `${seasonalFocus ? '☀️ Przygotuj się na sezon!\n\n' : ''}${emoji} Odkryj piękno naturalnego ${material} w Twoim ogrodzie!\n\n✨ Ręcznie wykonane przez mistrzów stolarstwa\n🌳 ${uniqueFeatures || 'Ekologiczne materiały najwyższej jakości'}\n💎 ${style.charAt(0).toUpperCase() + style.slice(1)} design\n🛡️ Odporne na warunki atmosferyczne\n\n#mebleogrodowe #${productType}ogrodowy #${material} #${style}design #outdoorfurniture #polskastolarka #gardenfurniture #mebledoogrodu`;

  const keywords = [
    'meble ogrodowe',
    `${productType} ogrodowy`,
    `meble ${material}`,
    'outdoor living',
    'garden design',
    `${style} furniture`,
    'home garden',
    'polska stolarka'
  ];

  return {
    platform: 'Instagram Ads',
    headline,
    description,
    cta: '🛍️ Sprawdź w Sklepie',
    keywords
  };
}

function generateLinkedInAd(formData: any, insights: any) {
  const { productType, material, style, targetAudience, uniqueFeatures } = formData;

  const isBusiness = targetAudience === 'restauracje' || targetAudience === 'hotele';

  if (!isBusiness) {
    return generateGoogleAd(formData, insights); // Fallback dla nieprofesjonalnych grup
  }

  const headline = `Profesjonalne Meble Ogrodowe dla ${targetAudience === 'restauracje' ? 'Gastronomii' : 'Hotelarstwa'} | ${material.charAt(0).toUpperCase() + material.slice(1)}`;

  const description = `Zwiększ atrakcyjność swojego ${targetAudience === 'restauracje' ? 'lokalu' : 'obiektu'} dzięki meblom ogrodowym premium. Nasze ${productType === 'zestaw' ? 'zestawy' : productType + 'y'} z ${material} łączą trwałość komercyjną z eleganckim designem. ${uniqueFeatures ? uniqueFeatures + '. ' : ''}Idealne do intensywnego użytkowania w przestrzeniach gastronomicznych i hotelowych. Profesjonalna obsługa B2B, faktury VAT, możliwość dużych zamówień. Zaufali nam właściciele ${targetAudience === 'restauracje' ? 'restauracji' : 'hoteli'} w całej Polsce.`;

  const keywords = [
    'meble ogrodowe B2B',
    'meble gastronomiczne',
    'wyposażenie ogródków',
    'meble hotelowe',
    `${productType} komercyjny`,
    'meble outdoor B2B',
    'wyposażenie restauracji'
  ];

  return {
    platform: 'LinkedIn Ads',
    headline,
    description,
    cta: '📧 Zapytaj o Ofertę B2B',
    keywords
  };
}

function generateStrategy(formData: any, insights: any) {
  const { budget, targetAudience, location } = formData;

  const budgetStrategies: any = {
    'niski': 'Skup się na kampaniach Google Search z long-tail keywords i remarketingu. Wykorzystaj organiczny zasięg na Facebooku poprzez grupy tematyczne.',
    'średni': 'Zrównoważony mix Google Ads i Facebook/Instagram Ads. Możesz testować różne kreacje i targetowanie. Dodaj remarketing dynamiczny.',
    'wysoki': 'Pełna kampania wielokanałowa: Google Search, Display, Facebook, Instagram, LinkedIn. Zaawansowany remarketing, lookalike audiences, video ads.'
  };

  const locationStrategy = location ?
    ` Użyj geo-targetowania na ${location} z radiusem 50km. ` :
    ' Targetuj ogólnopolsko z wyższymi stawkami w dużych miastach. ';

  const platformPriority = insights.platforms.join(' → ');

  return `${budgetStrategies[budget]}${locationStrategy}Priorytet platform: ${platformPriority}. Rekomendowany czas kampanii: minimum 2 tygodnie testowe, następnie optymalizacja co 3-5 dni. ${insights.motivations[0]} to główny driver - podkreślaj to w komunikacji. Testuj A/B różne kreacje obrazkowe pokazujące meble w kontekście użytkowania (real-life settings).`;
}
