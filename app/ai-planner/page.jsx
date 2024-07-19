import { GoogleGenerativeAI } from "@google/generative-ai";

export const metadata = {
  title: "AI Planner | Bit Travellers",
  description:
    "Discover the World Effortlessly with Bit Travellers' AI Planner!",
};

const AiPlanner = () => {
  const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const prompt = "Write a story about an AI and magic";
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    console.log(text);
  };

  return (
    <div>
      <h1 className="text-center">AI Planner</h1>
      <h4>Plan your next adventure</h4>
    </div>
  );
};

export default AiPlanner;
