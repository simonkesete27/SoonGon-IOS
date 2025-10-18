import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChefHat, Sparkles, ArrowLeft, Crown } from "lucide-react";
import { InvokeLLM } from "@/api/integrations";
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from "framer-motion";
import { t } from "../utils/translations";
import { User } from "@/api/entities";
import { hasFeatureAccess } from "../utils/planLimits";

export default function RecipeSuggestions({ expiringItems, onUpgradeClick }) {
  const [recipe, setRecipe] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);

  React.useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await User.me();
      setUser(currentUser);
    } catch (e) {
      // User not logged in
    }
  };

  if (!expiringItems || expiringItems.length === 0) return null;

  const plan = user?.subscription_plan || 'free';
  const canUseRecipes = hasFeatureAccess('allowRecipeSuggestions', plan, user?.email);

  const generateRecipe = async () => {
    if (!canUseRecipes) {
      if (onUpgradeClick) onUpgradeClick();
      return;
    }

    setIsLoading(true);
    const itemNames = expiringItems.map(item => item.name).join(", ");
    
    const prompt = `Create a delicious and practical recipe using these ingredients that are about to expire: ${itemNames}. 
    Make it fun, easy to follow, and include cooking time. Format it nicely with sections for ingredients and instructions.`;

    try {
      const response = await InvokeLLM({ prompt });
      setRecipe(response);
    } catch (error) {
      console.error("Failed to generate recipe:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!canUseRecipes) {
    return (
      <Card className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border-2 border-green-300 overflow-hidden shadow-xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-white" />
            </div>
            <Crown className="w-6 h-6 text-yellow-500" />
          </div>
          <CardTitle className="text-2xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            {t('recipe.title')}
          </CardTitle>
          <CardDescription className="text-gray-700 font-semibold">
            You have {expiringItems.length} item{expiringItems.length !== 1 ? 's' : ''} expiring soon! 
            Upgrade to get AI recipe suggestions.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button
            onClick={onUpgradeClick}
            className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 text-white font-bold px-6 py-3 rounded-xl text-lg shadow-lg"
          >
            <Crown className="w-5 h-5 mr-2" />
            View Plans & Upgrade
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (recipe) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
      >
        <Card className="bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 border-2 border-orange-300 overflow-hidden shadow-2xl">
          <CardHeader>
            <Button
              variant="ghost"
              onClick={() => setRecipe(null)}
              className="w-fit mb-4 hover:bg-orange-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {t('recipe.anotherRecipe')}
            </Button>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center animate-bounce">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-black text-orange-900">
                Your Recipe is Ready! 👨‍🍳
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-lg max-w-none">
              <ReactMarkdown
                components={{
                  h1: ({node, ...props}) => <h1 className="text-3xl font-black text-orange-900 mb-4" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-2xl font-bold text-orange-800 mt-6 mb-3" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-xl font-bold text-orange-700 mt-4 mb-2" {...props} />,
                  p: ({node, ...props}) => <p className="text-gray-700 mb-3 leading-relaxed" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc list-inside mb-4 space-y-2" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal list-inside mb-4 space-y-2" {...props} />,
                  li: ({node, ...props}) => <li className="text-gray-700" {...props} />,
                }}
              >
                {recipe}
              </ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 border-2 border-green-300 overflow-hidden shadow-xl hover:shadow-2xl transition-shadow">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center animate-bounce">
            <ChefHat className="w-6 h-6 text-white" />
          </div>
          <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse" />
        </div>
        <CardTitle className="text-2xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
          {t('recipe.title')}
        </CardTitle>
        <CardDescription className="text-gray-700 font-semibold text-lg">
          {t('recipe.description')}
        </CardDescription>
      </CardHeader>
      <CardContent className="text-center">
        <Button
          onClick={generateRecipe}
          disabled={isLoading}
          className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 hover:from-green-600 hover:via-emerald-600 hover:to-teal-700 text-white font-bold px-6 py-3 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" />
              {t('recipe.cooking')}
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              {t('recipe.getInspo')}
            </>
          )}
        </Button>
        {isLoading && (
          <p className="text-sm text-gray-600 mt-4 font-semibold animate-pulse">
            {t('recipe.aiChef')}
          </p>
        )}
      </CardContent>
    </Card>
  );
}