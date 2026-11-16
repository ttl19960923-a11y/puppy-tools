"use client";

import { useState } from "react";

type AgeGroup = "puppy" | "adult";
type ActivityLevel = "low" | "normal" | "high";

type FeedingResult = {
  calories: number;
  grams: number;
  meals: number;
  gramsPerMeal: number;
};

export default function BorderCollieFeedingCalculator() {
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState<AgeGroup>("adult");
  const [activity, setActivity] = useState<ActivityLevel>("normal");
  const [foodCalories, setFoodCalories] = useState("3800");
  const [result, setResult] = useState<FeedingResult | null>(null);
  const [error, setError] = useState("");

  function calculateFood() {
    setError("");
    setResult(null);

    const dogWeight = Number(weight);
    const kcalPerKg = Number(foodCalories);

    if (
      !weight.trim() ||
      !Number.isFinite(dogWeight) ||
      dogWeight <= 0 ||
      dogWeight > 100
    ) {
      setError("Please enter a valid dog weight between 0 and 100 kg.");
      return;
    }

    if (
      !foodCalories.trim() ||
      !Number.isFinite(kcalPerKg) ||
      kcalPerKg < 1000 ||
      kcalPerKg > 7000
    ) {
      setError(
        "Please enter a food calorie density between 1,000 and 7,000 kcal/kg."
      );
      return;
    }

    // Resting Energy Requirement (RER)
    const rer = 70 * Math.pow(dogWeight, 0.75);

    // General illustrative maintenance/growth factors.
    // Individual needs vary substantially.
    const factors = {
      puppy: {
        low: 1.8,
        normal: 2.2,
        high: 2.6,
      },
      adult: {
        low: 1.2,
        normal: 1.6,
        high: 2.0,
      },
    };

    const factor = factors[age][activity];

    const dailyCalories = rer * factor;
    const dailyGrams = (dailyCalories / kcalPerKg) * 1000;

    const meals = age === "puppy" ? 3 : 2;

    setResult({
      calories: Math.round(dailyCalories),
      grams: Math.round(dailyGrams),
      meals,
      gramsPerMeal: Math.round(dailyGrams / meals),
    });
  }

  return (
    <section className="mt-12 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h2 className="text-2xl font-bold text-slate-900">
        Estimate Your Border Collie's Daily Food
      </h2>

      <p className="mt-3 leading-7 text-slate-600">
        Enter your dog's weight, life stage, activity level, and the calorie
        density listed on the food package. Results are approximate starting
        points, not individualized feeding prescriptions.
      </p>

      <div className="mt-8">
        <label
          htmlFor="border-collie-weight"
          className="mb-2 block text-sm font-medium"
        >
          Border Collie Weight (kg)
        </label>

        <input
          id="border-collie-weight"
          type="number"
          min="0.1"
          max="100"
          step="0.1"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          placeholder="Example: 18"
          className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        />
      </div>

      <div className="mt-6">
        <label
          htmlFor="border-collie-age"
          className="mb-2 block text-sm font-medium"
        >
          Life Stage
        </label>

        <select
          id="border-collie-age"
          value={age}
          onChange={(e) => setAge(e.target.value as AgeGroup)}
          className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        >
          <option value="puppy">Puppy (growth estimate)</option>
          <option value="adult">Adult</option>
        </select>
      </div>

      <div className="mt-6">
        <label
          htmlFor="border-collie-activity"
          className="mb-2 block text-sm font-medium"
        >
          Activity Level
        </label>

        <select
          id="border-collie-activity"
          value={activity}
          onChange={(e) => setActivity(e.target.value as ActivityLevel)}
          className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        >
          <option value="low">Low activity</option>
          <option value="normal">Normal activity</option>
          <option value="high">High activity</option>
        </select>
      </div>

      <div className="mt-6">
        <label
          htmlFor="border-collie-food-calories"
          className="mb-2 block text-sm font-medium"
        >
          Food Calorie Density (kcal/kg)
        </label>

        <input
          id="border-collie-food-calories"
          type="number"
          min="1000"
          max="7000"
          step="1"
          value={foodCalories}
          onChange={(e) => setFoodCalories(e.target.value)}
          placeholder="Example: 3800"
          className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
        />

        <p className="mt-2 text-sm text-slate-500">
          Check your dog's food packaging for kcal/kg. The default value
          is an example for dry food, not a recommendation for your brand.
          This calculator is intended for complete dry dog food.
        </p>
      </div>

      <button
        type="button"
        onClick={calculateFood}
        className="mt-8 rounded-2xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
      >
        Calculate Feeding Amount
      </button>

      {error && (
        <p role="alert" className="mt-5 text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      {result && (
        <div
          aria-live="polite"
          className="mt-8 rounded-2xl bg-slate-50 p-6"
        >
          <h3 className="text-xl font-bold text-slate-900">
            Estimated Daily Feeding Amount
          </h3>

          <p className="mt-5 text-sm text-slate-600">
            Estimated daily energy
          </p>

          <p className="mt-1 text-2xl font-bold text-slate-900">
            {result.calories} kcal/day
          </p>

          <p className="mt-5 text-sm text-slate-600">
            Estimated daily food amount
          </p>

          <p className="mt-1 text-3xl font-bold text-blue-600">
            {result.grams} g/day
          </p>

          <p className="mt-5 text-sm text-slate-600">
            Example feeding schedule
          </p>

          <p className="mt-1 text-lg font-semibold text-slate-900">
            {result.meals} meals per day · approximately{" "}
            {result.gramsPerMeal} g per meal
          </p>

          <p className="mt-5 text-sm leading-6 text-slate-600">
            These figures are rough estimates. Actual requirements depend
            on age, neuter status, body condition, health, and exercise.
            Puppy energy needs change rapidly during growth. Working dogs
            may need substantially different amounts. Monitor weight and
            body condition, and consult your veterinarian when adjusting
            feeding plans.
          </p>
        </div>
      )}
    </section>
  );
}
