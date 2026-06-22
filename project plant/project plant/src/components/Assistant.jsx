import React, { useMemo, useState } from 'react';
import { Bot, Send, UserRound } from 'lucide-react';
import { plantDatabase } from '../data/plantdatabase';

const starterMessages = [
  {
    role: 'assistant',
    text: 'Ask about a plant, compound, use, AYUSH system, or precaution from the local library.',
  },
];

const createAnswer = (question) => {
  const normalizedQuestion = question.toLowerCase();
  const matches = plantDatabase.filter((plant) => {
    const searchableText = [
      plant.commonName,
      plant.scientificName,
      plant.family,
      plant.description,
      ...plant.ayushSystems,
      ...plant.uses,
      ...plant.precautions,
      ...plant.activeCompounds,
      ...plant.similarPlants,
    ].join(' ').toLowerCase();

    return searchableText.includes(normalizedQuestion) ||
      normalizedQuestion.includes(plant.commonName.toLowerCase().split(' ')[0]);
  });

  const directMatch = matches[0];

  if (!directMatch) {
    return 'I could not find a close match in the local plant library. Try asking about Tulsi, Neem, Aloe Vera, Ashwagandha, Giloy, Amla, Turmeric, Brahmi, Moringa, or Bael.';
  }

  if (normalizedQuestion.includes('precaution') || normalizedQuestion.includes('safe')) {
    return `${directMatch.commonName} precautions: ${directMatch.precautions.join(' ')} This is educational only, not medical advice.`;
  }

  if (normalizedQuestion.includes('compound') || normalizedQuestion.includes('chemical')) {
    return `${directMatch.commonName} active compounds include ${directMatch.activeCompounds.join(', ')}.`;
  }

  if (normalizedQuestion.includes('system') || normalizedQuestion.includes('ayush')) {
    return `${directMatch.commonName} appears in these AYUSH systems: ${directMatch.ayushSystems.join(', ')}.`;
  }

  return `${directMatch.commonName} (${directMatch.scientificName}) is known for: ${directMatch.uses.join(', ')}. Key compounds: ${directMatch.activeCompounds.join(', ')}. Precaution: ${directMatch.precautions[0]}`;
};

export default function Assistant() {
  const [messages, setMessages] = useState(starterMessages);
  const [question, setQuestion] = useState('');

  const suggestions = useMemo(() => [
    'What is Tulsi used for?',
    'Neem precautions',
    'Turmeric compounds',
    'Which systems mention Aloe Vera?',
  ], []);

  const submitQuestion = (event, selectedQuestion = question) => {
    event?.preventDefault();
    const trimmedQuestion = selectedQuestion.trim();

    if (!trimmedQuestion) {
      return;
    }

    setMessages((currentMessages) => [
      ...currentMessages,
      { role: 'user', text: trimmedQuestion },
      { role: 'assistant', text: createAnswer(trimmedQuestion) },
    ]);
    setQuestion('');
  };

  return (
    <section className="assistant-shell">
      <div className="assistant-messages">
        {messages.map((message, index) => {
          const isUser = message.role === 'user';
          const Icon = isUser ? UserRound : Bot;

          return (
            <div className={`message-row ${isUser ? 'message-row-user' : ''}`} key={`${message.role}-${index}`}>
              <div className="message-icon">
                <Icon className="w-4 h-4" />
              </div>
              <div className={`message-bubble ${isUser ? 'message-bubble-user' : ''}`}>
                {message.text}
              </div>
            </div>
          );
        })}
      </div>

      <div className="suggestion-row">
        {suggestions.map((suggestion) => (
          <button
            type="button"
            key={suggestion}
            onClick={(event) => submitQuestion(event, suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>

      <form className="assistant-form" onSubmit={submitQuestion}>
        <input
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask about a plant..."
        />
        <button type="submit" aria-label="Send question">
          <Send className="w-5 h-5" />
        </button>
      </form>
    </section>
  );
}
