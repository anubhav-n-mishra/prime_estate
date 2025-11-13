import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export interface PropertyCardProps {
  imageUrl: string;
  name: string;
  location: string;
  price: string;
  beds: number;
  baths: number;
  sqft: string;
}

export function PropertyCard({ imageUrl, name, location, price, beds, baths, sqft }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="group bg-card rounded-xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300"
    >
      <div className="relative overflow-hidden h-64">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
          Featured
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-2">{name}</h3>
        <div className="flex items-center text-muted-foreground mb-4">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="text-sm">{location}</span>
        </div>
        <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
          <span>{beds} Beds</span>
          <span>{baths} Baths</span>
          <span>{sqft} sqft</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">{price}</span>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
}
