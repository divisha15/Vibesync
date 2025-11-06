import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CategorySelect } from "@/components/CategorySelect";
import { RecommendationCard } from "@/components/RecommendationCard";
import { mockMovies, getRecommendations, Item } from "@/data/mockData";
import { motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Movies() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<Item[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGetRecommendations = async () => {
    if (selectedIds.length === 0) {
      toast({
        title: "Select your favorites",
        description: "Please select at least one movie to get recommendations.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // TODO: Replace with actual ML API call
      const results = await getRecommendations("movies", selectedIds);
      setRecommendations(results);
      toast({
        title: "Recommendations ready!",
        description: `Found ${results.length} movies based on your taste.`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get recommendations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto space-y-6"
      >
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Movie Recommendations</h2>
          <p className="text-muted-foreground">
            Select up to 5 of your favorite movies to get personalized recommendations
          </p>
        </div>

        <CategorySelect
          items={mockMovies}
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          placeholder="Select your top 5 movies..."
        />

        <Button
          onClick={handleGetRecommendations}
          className="w-full"
          size="lg"
          disabled={loading || selectedIds.length === 0}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Analyzing your vibe...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-5 w-5" />
              Get Recommendations
            </>
          )}
        </Button>
      </motion.div>

      {recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <h3 className="text-2xl font-bold text-center">Recommended for You</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((item, index) => (
              <RecommendationCard key={item.id} item={item} index={index} />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
