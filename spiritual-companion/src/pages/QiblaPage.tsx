import { motion, useSpring, useTransform } from "framer-motion";
import { useLocation, getQiblaDirection, getDistanceToMecca } from "@/hooks/use-prayer";
import { useState, useEffect, useRef } from "react";
import { Navigation, Compass, MapPin, RefreshCw } from "lucide-react";
import { Motion } from '@capacitor/motion';
import { Button } from "@/components/ui/button";

export default function QiblaPage() {
  const { location, loading, error } = useLocation();
  const [compassHeading, setCompassHeading] = useState<number | null>(null);
  const [isCalibrating, setIsCalibrating] = useState(false);
  
  // Use a ref to store the raw heading for smoothing
  const lastHeadingRef = useRef<number | null>(null);
  
  // Smoothing factor (0.1 = heavy smoothing, 1.0 = no smoothing)
  const SMOOTHING_FACTOR = 0.15;

  useEffect(() => {
    let watchId: any;

    const startWatching = async () => {
      try {
        // Request permission if needed (especially for iOS)
        if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
          const permission = await (DeviceOrientationEvent as any).requestPermission();
          if (permission !== 'granted') {
            console.warn("Orientation permission denied");
            return;
          }
        }

        watchId = await Motion.addListener('orientation', (event) => {
          if (event.alpha !== null) {
            let newHeading = 360 - event.alpha;
            
            // Apply simple low-pass filter for smoothing
            if (lastHeadingRef.current !== null) {
              // Handle degree wrap-around (359 -> 0)
              let diff = newHeading - lastHeadingRef.current;
              if (diff > 180) diff -= 360;
              if (diff < -180) diff += 360;
              
              newHeading = lastHeadingRef.current + diff * SMOOTHING_FACTOR;
            }
            
            lastHeadingRef.current = newHeading;
            setCompassHeading(newHeading);
          }
        });
      } catch (err) {
        console.error("Could not start motion tracking", err);
      }
    };

    startWatching();

    return () => {
      if (watchId) {
        watchId.remove();
      }
    };
  }, []);

  const qiblaAngle = location ? getQiblaDirection(location.latitude, location.longitude) : 0;
  const distance = location ? getDistanceToMecca(location.latitude, location.longitude) : 0;
  
  // Calculate relative rotation
  const rotation = compassHeading !== null ? qiblaAngle - compassHeading : qiblaAngle;

  const handleRefreshLocation = () => {
    // This will trigger the useLocation effect due to clear dependency
    window.location.reload(); 
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-80 space-y-4">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-muted-foreground animate-pulse">Finding your location...</p>
      </div>
    );
  }

  if (error || !location) {
    return (
      <div className="p-6 text-center space-y-4">
        <div className="bg-destructive/10 p-4 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
          <MapPin className="text-destructive" size={32} />
        </div>
        <h2 className="text-lg font-semibold">Location Required</h2>
        <p className="text-sm text-muted-foreground">
          We need your location to calculate the exact Qibla direction. Please enable location services.
        </p>
        <Button onClick={handleRefreshLocation} variant="outline" className="w-full">
          <RefreshCw className="mr-2 h-4 w-4" /> Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="px-4 pt-6 pb-2 space-y-6 animate-fade-in max-w-md mx-auto">
      <div className="text-center space-y-1">
        <h1 className="font-arabic text-2xl text-foreground">Qibla Direction</h1>
        <div className="flex items-center justify-center text-xs text-muted-foreground">
          <MapPin size={12} className="mr-1" />
          <span>{location.city}, {location.country}</span>
        </div>
      </div>

      {/* Compass Container */}
      <div className="flex justify-center py-4">
        <div className="relative w-64 h-64">
          {/* Outer Decorative Ring */}
          <div className="absolute inset-[-8px] rounded-full border border-primary/20 animate-pulse-slow" />
          
          {/* Compass Body */}
          <div className="absolute inset-0 rounded-full border-4 border-border bg-card shadow-2xl overflow-hidden">
            {/* North Indicator */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1 h-3 bg-destructive rounded-full" />
            
            {/* Degree Notches (SVG for better performance) */}
            <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100">
              {[...Array(12)].map((_, i) => (
                <line
                  key={i}
                  x1="50" y1="5" x2="50" y2="10"
                  transform={`rotate(${i * 30} 50 50)`}
                  stroke="currentColor"
                  strokeWidth="1"
                />
              ))}
            </svg>

            {/* Directions */}
            {["N", "E", "S", "W"].map((dir, i) => (
              <span
                key={dir}
                className={`absolute text-sm font-bold ${dir === 'N' ? 'text-destructive' : 'text-muted-foreground'}`}
                style={{
                  top: i === 0 ? "15px" : i === 2 ? "auto" : "50%",
                  bottom: i === 2 ? "15px" : undefined,
                  left: i === 3 ? "15px" : i === 1 ? "auto" : "50%",
                  right: i === 1 ? "15px" : undefined,
                  transform: i === 0 || i === 2 ? "translateX(-50%)" : "translateY(-50%)",
                }}
              >
                {dir}
              </span>
            ))}
          </div>

          {/* Rotating Qibla Arrow */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: rotation }}
            transition={{ type: "spring", stiffness: 40, damping: 12, mass: 1 }}
          >
            <div className="flex flex-col items-center relative">
              <div className="absolute top-[-30px] flex flex-col items-center">
                <Navigation size={48} className="text-accent fill-accent drop-shadow-md" />
                <div className="text-[10px] font-bold text-accent bg-accent/10 px-1.5 py-0.5 rounded -mt-1 uppercase tracking-tighter">Kaaba</div>
              </div>
              <div className="w-1 h-20 gold-gradient rounded-full opacity-80" />
            </div>
          </motion.div>

          {/* Center Point */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 rounded-full border-2 border-background bg-accent shadow-inner z-10" />
          </div>
        </div>
      </div>

      {/* Accuracy Status */}
      <div className="flex items-center justify-center space-x-2 text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
        <div className={`w-2 h-2 rounded-full ${compassHeading !== null ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
        <span>{compassHeading !== null ? 'Compass Active' : 'Waiting for Sensor'}</span>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="islamic-card p-4 text-center border-b-4 border-b-accent/30"
        >
          <div className="flex items-center justify-center text-muted-foreground mb-1">
            <Compass size={14} className="mr-1" />
            <span className="text-[10px] uppercase font-bold">Bearing</span>
          </div>
          <p className="text-3xl font-bold text-accent leading-none">{qiblaAngle.toFixed(0)}°</p>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="islamic-card p-4 text-center border-b-4 border-b-primary/30"
        >
          <div className="flex items-center justify-center text-muted-foreground mb-1">
            <MapPin size={14} className="mr-1" />
            <span className="text-[10px] uppercase font-bold">Distance</span>
          </div>
          <div className="flex items-baseline justify-center space-x-1">
            <p className="text-3xl font-bold text-primary leading-none">{Math.round(distance).toLocaleString()}</p>
            <p className="text-[10px] font-bold text-muted-foreground uppercase">km</p>
          </div>
        </motion.div>
      </div>

      {/* Troubleshooting */}
      {compassHeading === null ? (
        <div className="islamic-card p-4 bg-amber-50/50 dark:bg-amber-950/20 border-l-4 border-l-amber-500">
          <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed font-medium">
            Sensor inactive. Ensure your device is flat and you have granted motion permissions. Move your device in a figure-8 pattern to calibrate.
          </p>
        </div>
      ) : (
        <p className="text-[10px] text-center text-muted-foreground italic px-6">
          Hold your device level. Ensure you are away from large metal objects or magnetic fields.
        </p>
      )}
    </div>
  );
}
