import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Phone, MapPin, Hospital, Ambulance, Shield, Navigation } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function EmergencyPage() {
  const [selectedCountry, setSelectedCountry] = useState('usa');
  const [locationError, setLocationError] = useState('');

  const emergencyContacts = {
    usa: {
      name: 'United States',
      flag: '🇺🇸',
      emergency: '911',
      poison: '1-800-222-1222',
      allergyEmergency: '911',
      mentalHealth: '988 (Suicide & Crisis Lifeline)'
    },
    uk: {
      name: 'United Kingdom',
      flag: '🇬🇧',
      emergency: '999 or 112',
      poison: '111 (NHS)',
      allergyEmergency: '999',
      mentalHealth: '116 123 (Samaritans)'
    },
    india: {
      name: 'India',
      flag: '🇮🇳',
      emergency: '112',
      poison: '1066',
      allergyEmergency: '102 / 108',
      mentalHealth: '9152987821 (Vandrevala Foundation)'
    },
    canada: {
      name: 'Canada',
      flag: '🇨🇦',
      emergency: '911',
      poison: '1-844-POISON-X (1-844-764-7669)',
      allergyEmergency: '911',
      mentalHealth: '1-833-456-4566 (Talk Suicide Canada)'
    },
    australia: {
      name: 'Australia',
      flag: '🇦🇺',
      emergency: '000',
      poison: '13 11 26',
      allergyEmergency: '000',
      mentalHealth: '13 11 14 (Lifeline)'
    },
    uae: {
      name: 'United Arab Emirates',
      flag: '🇦🇪',
      emergency: '999',
      poison: '800 424',
      allergyEmergency: '998',
      mentalHealth: '800 4673 (Dubai)'
    },
    germany: {
      name: 'Germany',
      flag: '🇩🇪',
      emergency: '112',
      poison: '030 19240 (Berlin)',
      allergyEmergency: '112',
      mentalHealth: '0800 1110111 (Telefonseelsorge)'
    },
    france: {
      name: 'France',
      flag: '🇫🇷',
      emergency: '112',
      poison: '01 40 05 48 48',
      allergyEmergency: '15 (SAMU)',
      mentalHealth: '01 45 39 40 00 (SOS Amitié)'
    },
    spain: {
      name: 'Spain',
      flag: '🇪🇸',
      emergency: '112',
      poison: '91 562 04 20',
      allergyEmergency: '112',
      mentalHealth: '024 (Suicide Prevention)'
    },
    japan: {
      name: 'Japan',
      flag: '🇯🇵',
      emergency: '119',
      poison: '072-727-2499 (Osaka)',
      allergyEmergency: '119',
      mentalHealth: '0570-064-556 (TELL)'
    }
  };

  const currentContacts = emergencyContacts[selectedCountry as keyof typeof emergencyContacts];

  const findNearestHospital = () => {
    if ('geolocation' in navigator) {
      setLocationError('');
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          
          // Open Google Maps with hospital search near user's location
          const mapsUrl = `https://www.google.com/maps/search/hospitals+emergency+room/@${latitude},${longitude},14z`;
          window.open(mapsUrl, '_blank');
        },
        (error) => {
          setLocationError('Unable to access your location. Please enable location services in your browser settings.');
          console.error('Geolocation error:', error);
        }
      );
    } else {
      setLocationError('Geolocation is not supported by your browser. Please search for hospitals manually.');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 xl:py-12">
      {/* Header */}
      <div className="mb-8 text-center animate-fade-in-up">
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-destructive p-4 animate-pulse-3d">
            <AlertCircle className="h-12 w-12 text-destructive-foreground" />
          </div>
        </div>
        <h1 className="mb-4 text-4xl font-bold xl:text-5xl text-destructive">
          Emergency Resources
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Quick access to emergency contacts, protocols, and nearest medical facilities
        </p>
      </div>

      {/* Critical Alert */}
      <Alert className="mb-8 border-destructive bg-destructive/10">
        <AlertCircle className="h-5 w-5 text-destructive" />
        <AlertDescription className="text-destructive font-semibold">
          If you are experiencing a life-threatening emergency, call your local emergency number immediately. Do not wait.
        </AlertDescription>
      </Alert>

      {/* Country Selector */}
      <div className="mb-8 max-w-md mx-auto animate-fade-in-up stagger-1">
        <label className="mb-2 block text-sm font-medium">Select Your Country</label>
        <Select value={selectedCountry} onValueChange={setSelectedCountry}>
          <SelectTrigger className="border-2 border-primary/20 h-12">
            <SelectValue placeholder="Select country" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(emergencyContacts).map(([key, value]) => (
              <SelectItem key={key} value={key}>
                <span className="flex items-center gap-2">
                  <span className="text-2xl">{value.flag}</span>
                  {value.name}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Find Nearest Hospital */}
      <Card className="mb-8 border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5 animate-fade-in-up stagger-2">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary p-3">
              <Hospital className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <CardTitle>Find Nearest Hospital</CardTitle>
              <CardDescription>Get real-time directions to the closest emergency room</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Button 
            onClick={findNearestHospital} 
            size="lg" 
            className="w-full gradient-primary text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            <Navigation className="mr-2 h-5 w-5" />
            Open Google Maps - Find Hospitals Near Me
          </Button>
          {locationError && (
            <Alert className="mt-4 border-warning bg-warning/10">
              <AlertCircle className="h-4 w-4 text-warning" />
              <AlertDescription className="text-warning text-sm">{locationError}</AlertDescription>
            </Alert>
          )}
          <p className="mt-3 text-xs text-muted-foreground text-center">
            This will open Google Maps in a new tab showing hospitals near your current location
          </p>
        </CardContent>
      </Card>

      {/* Emergency Contacts for Selected Country */}
      <div className="mb-8">
        <h2 className="mb-4 text-2xl font-bold text-center">
          <span className="text-3xl mr-2">{currentContacts.flag}</span>
          Emergency Contacts - {currentContacts.name}
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="border-2 border-destructive/30 hover:border-destructive/50 transition-all card-3d">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-destructive p-3">
                  <Phone className="h-6 w-6 text-destructive-foreground" />
                </div>
                <div>
                  <CardTitle className="text-destructive">General Emergency</CardTitle>
                  <CardDescription>Police, Fire, Ambulance</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {selectedCountry === 'india' ? (
                <a href={`tel:${currentContacts.emergency}`} className="block">
                  <div className="flex items-center gap-2 text-3xl font-bold text-destructive hover:underline">
                    <Phone className="h-6 w-6" />
                    {currentContacts.emergency}
                  </div>
                </a>
              ) : (
                <p className="text-3xl font-bold text-destructive">{currentContacts.emergency}</p>
              )}
            </CardContent>
          </Card>

          <Card className="border-2 border-warning/30 hover:border-warning/50 transition-all card-3d">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-warning p-3">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-warning">Poison Control</CardTitle>
                  <CardDescription>Food poisoning, toxic ingestion</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {selectedCountry === 'india' ? (
                <a href={`tel:${currentContacts.poison}`} className="block">
                  <div className="flex items-center gap-2 text-2xl font-bold text-warning hover:underline">
                    <Phone className="h-5 w-5" />
                    {currentContacts.poison}
                  </div>
                </a>
              ) : (
                <p className="text-2xl font-bold text-warning">{currentContacts.poison}</p>
              )}
            </CardContent>
          </Card>

          <Card className="border-2 border-primary/30 hover:border-primary/50 transition-all card-3d">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-primary p-3">
                  <Ambulance className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-primary">Allergy Emergency</CardTitle>
                  <CardDescription>Anaphylaxis, severe reactions</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {selectedCountry === 'india' ? (
                <a href={`tel:${currentContacts.allergyEmergency.split(' / ')[0]}`} className="block">
                  <div className="flex items-center gap-2 text-2xl font-bold text-primary hover:underline">
                    <Phone className="h-5 w-5" />
                    {currentContacts.allergyEmergency}
                  </div>
                </a>
              ) : (
                <p className="text-2xl font-bold text-primary">{currentContacts.allergyEmergency}</p>
              )}
            </CardContent>
          </Card>

          <Card className="border-2 border-secondary/30 hover:border-secondary/50 transition-all card-3d">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-secondary p-3">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-secondary">Mental Health Crisis</CardTitle>
                  <CardDescription>Suicide prevention, crisis support</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {selectedCountry === 'india' ? (
                <a href={`tel:${currentContacts.mentalHealth.split(' ')[0]}`} className="block">
                  <div className="flex items-center gap-2 text-xl font-bold text-secondary hover:underline">
                    <Phone className="h-5 w-5" />
                    {currentContacts.mentalHealth}
                  </div>
                </a>
              ) : (
                <p className="text-xl font-bold text-secondary">{currentContacts.mentalHealth}</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Anaphylaxis Protocol */}
      <Card className="mb-8 border-2 border-destructive/20">
        <CardHeader>
          <CardTitle className="text-destructive">Anaphylaxis Emergency Protocol</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-3">
            <li className="flex items-start space-x-3">
              <Badge className="bg-destructive text-destructive-foreground shrink-0">1</Badge>
              <span><strong>Call emergency services immediately</strong> - Do not wait to see if symptoms improve</span>
            </li>
            <li className="flex items-start space-x-3">
              <Badge className="bg-destructive text-destructive-foreground shrink-0">2</Badge>
              <span><strong>Administer epinephrine auto-injector</strong> (EpiPen) if available - Inject into outer thigh</span>
            </li>
            <li className="flex items-start space-x-3">
              <Badge className="bg-destructive text-destructive-foreground shrink-0">3</Badge>
              <span><strong>Position person lying down</strong> with legs elevated (unless vomiting or having trouble breathing)</span>
            </li>
            <li className="flex items-start space-x-3">
              <Badge className="bg-destructive text-destructive-foreground shrink-0">4</Badge>
              <span><strong>Second dose</strong> may be given after 5-15 minutes if symptoms don't improve</span>
            </li>
            <li className="flex items-start space-x-3">
              <Badge className="bg-destructive text-destructive-foreground shrink-0">5</Badge>
              <span><strong>Go to hospital</strong> even if symptoms improve - delayed reactions can occur</span>
            </li>
          </ol>
        </CardContent>
      </Card>

      {/* Warning Signs */}
      <Card className="bg-gradient-to-r from-warning/10 to-destructive/10 border-2 border-warning/30">
        <CardHeader>
          <CardTitle>Warning Signs Requiring Immediate Medical Attention</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
              <span className="text-sm">Difficulty breathing or swallowing</span>
            </div>
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
              <span className="text-sm">Swelling of lips, tongue, or throat</span>
            </div>
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
              <span className="text-sm">Rapid pulse or drop in blood pressure</span>
            </div>
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
              <span className="text-sm">Dizziness or loss of consciousness</span>
            </div>
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
              <span className="text-sm">Severe abdominal pain or vomiting</span>
            </div>
            <div className="flex items-start space-x-2">
              <AlertCircle className="h-5 w-5 text-destructive mt-0.5 shrink-0" />
              <span className="text-sm">Widespread hives or skin rash</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
