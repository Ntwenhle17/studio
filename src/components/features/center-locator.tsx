"use client";

import { recyclingCentersData } from "@/lib/data";
import {
  AdvancedMarker,
  APIProvider,
  Map,
  Pin,
} from "@vis.gl/react-google-maps";
import { useState, useEffect } from "react";
import { Button } from "../ui/button";
import { MapPin, LocateFixed } from "lucide-react";
import { Card } from "../ui/card";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { Terminal } from "lucide-react";

export function CenterLocator() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [userPosition, setUserPosition] = useState<{ lat: number; lng: number } | null>(null);

  const handleLocateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserPosition({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Error getting user location:", error);
          // Fallback to a default location if permission is denied
          setUserPosition({ lat: 34.0522, lng: -118.2437 });
        }
      );
    } else {
       // Fallback to a default location if geolocation is not supported
       setUserPosition({ lat: 34.0522, lng: -118.2437 });
    }
  };

  useEffect(() => {
    handleLocateMe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const mapCenter = userPosition || { lat: 34.0522, lng: -118.2437 };

  if (!apiKey) {
    return (
      <Alert>
        <Terminal className="h-4 w-4" />
        <AlertTitle>Configuration Missing</AlertTitle>
        <AlertDescription>
          Google Maps API key is not configured. Please add{" "}
          <code className="font-mono">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to your environment variables.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="grid h-full grid-cols-1 gap-6 md:grid-cols-3">
      <div className="flex flex-col gap-4">
        <h2 className="font-headline text-2xl font-semibold">Nearby Centers</h2>
        <div className="flex flex-col gap-3">
          {recyclingCentersData.map((center) => (
            <Card key={center.id} className="p-4">
              <h3 className="font-semibold">{center.name}</h3>
              <p className="text-sm text-muted-foreground">{center.address}</p>
            </Card>
          ))}
        </div>
         <Button onClick={handleLocateMe} className="mt-4">
            <LocateFixed className="mr-2 h-4 w-4" />
            Find Centers Near Me
        </Button>
      </div>
      <div className="h-[400px] w-full md:h-full md:col-span-2">
        <Card className="h-full w-full overflow-hidden rounded-lg">
          <APIProvider apiKey={apiKey}>
            <Map
              zoom={13}
              center={mapCenter}
              mapId={"ecosnap-map"}
              gestureHandling={"greedy"}
              disableDefaultUI={true}
            >
              {recyclingCentersData.map((center) => (
                <AdvancedMarker key={center.id} position={center.position}>
                  <Pin
                    background={"hsl(var(--primary))"}
                    borderColor={"hsl(var(--primary-foreground))"}
                    glyphColor={"hsl(var(--primary-foreground))"}
                  />
                </AdvancedMarker>
              ))}
              {userPosition && (
                 <AdvancedMarker position={userPosition}>
                    <div className="h-4 w-4 rounded-full bg-blue-500 border-2 border-white shadow-md"></div>
                </AdvancedMarker>
              )}
            </Map>
          </APIProvider>
        </Card>
      </div>
    </div>
  );
}
