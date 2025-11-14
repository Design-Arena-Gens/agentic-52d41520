'use client';

import { useState } from 'react';

interface AdVariant {
  platform: string;
  headline: string;
  description: string;
  cta: string;
  keywords: string[];
}

interface AdResult {
  variants: AdVariant[];
  targetAudience: string;
  strategy: string;
}

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AdResult | null>(null);
  const [error, setError] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    productType: 'stół',
    material: 'drewno',
    style: 'klasyczny',
    targetAudience: 'właściciele domów',
    budget: 'średni',
    uniqueFeatures: '',
    includePrice: false,
    priceRange: '',
    location: '',
    seasonalFocus: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/generate-ad', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Błąd generowania reklamy');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError('Wystąpił błąd podczas generowania reklamy. Spróbuj ponownie.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🪑 Generator Reklam</h1>
        <p>Inteligentny agent do tworzenia reklam mebli ogrodowych</p>
      </div>

      <div className="main-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Typ produktu</label>
            <select name="productType" value={formData.productType} onChange={handleChange}>
              <option value="stół">Stół ogrodowy</option>
              <option value="krzesło">Krzesło ogrodowe</option>
              <option value="ławka">Ławka ogrodowa</option>
              <option value="leżak">Leżak</option>
              <option value="huśtawka">Huśtawka ogrodowa</option>
              <option value="zestaw">Zestaw mebli</option>
              <option value="pergola">Pergola</option>
              <option value="altana">Altana</option>
            </select>
          </div>

          <div className="form-group">
            <label>Materiał</label>
            <select name="material" value={formData.material} onChange={handleChange}>
              <option value="drewno">Drewno naturalne</option>
              <option value="drewno-egzotyczne">Drewno egzotyczne</option>
              <option value="sosna">Sosna impregnowana</option>
              <option value="dąb">Dąb</option>
              <option value="akacja">Akacja</option>
              <option value="bambus">Bambus</option>
              <option value="teak">Teak</option>
            </select>
          </div>

          <div className="form-group">
            <label>Styl</label>
            <select name="style" value={formData.style} onChange={handleChange}>
              <option value="klasyczny">Klasyczny</option>
              <option value="nowoczesny">Nowoczesny</option>
              <option value="rustykalny">Rustykalny</option>
              <option value="skandynawski">Skandynawski</option>
              <option value="minimalistyczny">Minimalistyczny</option>
              <option value="luksusowy">Luksusowy</option>
            </select>
          </div>

          <div className="form-group">
            <label>Grupa docelowa</label>
            <select name="targetAudience" value={formData.targetAudience} onChange={handleChange}>
              <option value="właściciele domów">Właściciele domów</option>
              <option value="młode rodziny">Młode rodziny</option>
              <option value="seniorzy">Seniorzy</option>
              <option value="restauracje">Właściciele restauracji/kawiarni</option>
              <option value="hotele">Hotele i pensjonaty</option>
              <option value="premium">Klienci premium</option>
            </select>
          </div>

          <div className="form-group">
            <label>Budżet kampanii</label>
            <select name="budget" value={formData.budget} onChange={handleChange}>
              <option value="niski">Niski (do 1000 zł)</option>
              <option value="średni">Średni (1000-5000 zł)</option>
              <option value="wysoki">Wysoki (powyżej 5000 zł)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Unikalne cechy produktu</label>
            <textarea
              name="uniqueFeatures"
              value={formData.uniqueFeatures}
              onChange={handleChange}
              placeholder="np. ręcznie robione, odporne na warunki atmosferyczne, ekologiczne, z certyfikatem FSC..."
            />
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              id="includePrice"
              name="includePrice"
              checked={formData.includePrice}
              onChange={handleChange}
            />
            <label htmlFor="includePrice">Uwzględnij cenę w reklamie</label>
          </div>

          {formData.includePrice && (
            <div className="form-group">
              <label>Przedział cenowy</label>
              <input
                type="text"
                name="priceRange"
                value={formData.priceRange}
                onChange={handleChange}
                placeholder="np. od 1500 zł, 2500-3000 zł"
              />
            </div>
          )}

          <div className="form-group">
            <label>Lokalizacja (opcjonalnie)</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="np. Warszawa, Kraków, cała Polska"
            />
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              id="seasonalFocus"
              name="seasonalFocus"
              checked={formData.seasonalFocus}
              onChange={handleChange}
            />
            <label htmlFor="seasonalFocus">Akcent sezonowy (wiosna/lato)</label>
          </div>

          <button type="submit" className="button" disabled={loading}>
            {loading ? 'Generuję reklamy...' : '🚀 Wygeneruj reklamy'}
          </button>
        </form>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Tworzę spersonalizowane reklamy dla Twoich mebli...</p>
          </div>
        )}

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {result && (
          <div className="result-section">
            <div className="ad-preview">
              <h3>📊 Strategia kampanii</h3>
              <div className="ad-content">
                <h4>Grupa docelowa:</h4>
                <p>{result.targetAudience}</p>
                <h4 style={{marginTop: '1rem'}}>Rekomendowana strategia:</h4>
                <p>{result.strategy}</p>
              </div>
            </div>

            <h3 style={{marginBottom: '1rem', color: 'white'}}>📱 Warianty reklam</h3>
            <div className="ad-variants">
              {result.variants.map((variant, index) => (
                <div key={index} className="variant-card">
                  <div className="variant-header">
                    <span className="variant-title">Wariant {index + 1}</span>
                    <span className="variant-platform">{variant.platform}</span>
                  </div>
                  <div className="ad-content">
                    <h4>Nagłówek:</h4>
                    <p><strong>{variant.headline}</strong></p>
                    <h4 style={{marginTop: '1rem'}}>Opis:</h4>
                    <p>{variant.description}</p>
                    <h4 style={{marginTop: '1rem'}}>Call to Action:</h4>
                    <p><strong>{variant.cta}</strong></p>
                    <h4 style={{marginTop: '1rem'}}>Słowa kluczowe:</h4>
                    <p>{variant.keywords.join(', ')}</p>
                  </div>
                  <button
                    className={`copy-button ${copiedIndex === index ? 'copied' : ''}`}
                    onClick={() => copyToClipboard(
                      `${variant.headline}\n\n${variant.description}\n\n${variant.cta}\n\nSłowa kluczowe: ${variant.keywords.join(', ')}`,
                      index
                    )}
                  >
                    {copiedIndex === index ? '✓ Skopiowano!' : '📋 Kopiuj reklamę'}
                  </button>
                </div>
              ))}
            </div>

            <div className="info-box">
              <h4>💡 Wskazówki dotyczące wdrożenia:</h4>
              <ul>
                <li>Przetestuj różne warianty przez 3-5 dni i wybierz najlepiej konwertujący</li>
                <li>Dostosuj stawki za kliknięcie w zależności od konkurencji w Twojej lokalizacji</li>
                <li>Użyj wysokiej jakości zdjęć produktów w prawdziwym otoczeniu ogrodowym</li>
                <li>Rozważ dodanie opinii klientów lub certyfikatów jakości</li>
                <li>Monitoruj CTR (Click Through Rate) i dostosowuj kreacje co tydzień</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
