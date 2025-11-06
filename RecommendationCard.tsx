import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Item } from "@/data/mockData";

interface RecommendationCardProps {
  item: Item;
  index: number;
}

export function RecommendationCard({ item, index }: RecommendationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      className="h-full"
    >
      <Card className="overflow-hidden h-full border-2 hover:border-primary transition-colors">
        <div className="aspect-[3/4] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover transition-transform hover:scale-110"
          />
        </div>
        <CardHeader className="p-4">
          <CardTitle className="text-lg">{item.title}</CardTitle>
          <CardDescription>{item.description}</CardDescription>
        </CardHeader>
      </Card>
    </motion.div>
  );
}
