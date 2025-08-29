'use client';

import { Divider } from 'antd';
import Card from '@/app/components/cardsWithLoadingAndImages';
import Meta from 'antd/es/card/Meta';
import useCardLoading from '@/app/components/cardsWithLoadingAndImages/hooks/useCardLoading';
import Image from 'next/image';
import arrozImage from '@/public/images/arrozBranco.png';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';

interface ingredients {
  ingredient: string;
  description: string;
  image: string;
}

interface Recipe {
  id: number;
  name: string;
  description: string;
  difficulty: number;
  image?: string;
  recipeIngredients: ingredients[];
  prepare: string[];
  createdAt: string;
  updatedAt: string;
}

export default function Home() {
  const { isLoading, setIsLoading } = useCardLoading();
  const [recipeData, setRecipeData] = useState<Recipe[] | null>(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await fetch(`http://localhost:8080/v1/recipes`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
        });
        const data = await response.json();
        console.log('Fetched data:', data);
        setRecipeData(data);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching recipe:', error);
      }
    };

    setIsLoading(true);
    fetchRecipe();
  }, []);

  function redirectToPage(id: number) {
    redirect(`receitas/${id}`);
  }

  const getRecipesByDifficulty = (difficulty: number): Recipe[] => {
    if (!recipeData) return [];
    return recipeData.filter(recipe => recipe.difficulty === difficulty);
  };

  const renderRecipeCards = (difficulty: number) => {
    const recipes = getRecipesByDifficulty(difficulty);

    return recipes.map((recipe) => (
      <div key={recipe.id} className="w-5/6">
        <Card
          action={() => {
            redirectToPage(recipe.id);
          }}
          loading={isLoading}
          cover={
            recipe.image ? (
              <Image alt={recipe.name} src={recipe.image} width={300} height={200} />
            ) : (
              <Image alt={recipe.name} src={arrozImage} />
            )
          }
        >
          <Meta
            title={recipe.name}
            description={recipe.description.length > 100 ? recipe.description.substring(0, 100) + '...' : recipe.description}
          />
        </Card>
      </div>
    ));
  };


  return (
    <div className="p-4 min-h-screen flex flex-col">
      <div>
        <Divider orientation="left">
          <h2>Receitas 1 Estrela</h2>
        </Divider>
        <div className="flex gap-2">
          <div className="w-5/6">
            {renderRecipeCards(1)}
          </div>
        </div>
      </div>
      <div>
        <Divider orientation="left">
          <h2>Receitas 2 Estrelas</h2>
        </Divider>
        <div className="flex gap-2 w-1/6">
          <div className="w-5/6">
            {renderRecipeCards(2)}
          </div>
        </div>
      </div>
      <div>
        <Divider orientation="left">
          <h2>Receitas 3 Estrelas</h2>
        </Divider>
        <div className="flex gap-2">
          <div className="w-5/6">
            {renderRecipeCards(3)}
          </div>
        </div>
      </div>
      <div>
        <Divider orientation="left">
          <h2>Receitas 4 Estrelas</h2>
        </Divider>
        <div className="flex gap-2">
          <div className="w-5/6">
            {renderRecipeCards(4)}
          </div>
        </div>
      </div>
      <div>
        <Divider orientation="left">
          <h2>Receitas 5 Estrelas</h2>
        </Divider>
        <div className="flex gap-2">
          <div className="w-5/6">
            {renderRecipeCards(5)}
          </div>
        </div>
      </div>
    </div>
  );
}
