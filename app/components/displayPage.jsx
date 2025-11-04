'use client';
import React, { useState, useRef } from 'react';
import Papa from 'papaparse';

export default function FlashcardApp() {
  const [flashcards, setFlashcards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const colors = ['pink', 'blue', 'green', 'yellow'];

  const flipCard = () => setShowAnswer(!showAnswer);

  const nextCard = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
      setErrorMessage('');
    }
  };

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowAnswer(false);
      setErrorMessage('');
    }
  };

  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const validateCSVHeaders = (headers) => {
    // Normalize headers for case and trimming
    const normalizedHeaders = headers.map(h => h.toLowerCase().trim());
    return normalizedHeaders.length >= 2 &&
           normalizedHeaders[0] === 'question' &&
           normalizedHeaders[1] === 'answer';
  };

  const handleFileChange = (e) => {
    setErrorMessage('');
    const file = e.target.files[0];
    if (file) {
      const fileType = file.type;
      const fileName = file.name;

      // Check file extension
      const isCSVType = fileType === 'text/csv' || fileName.toLowerCase().endsWith('.csv');
      if (!isCSVType) {
        setErrorMessage('Invalid file format. Please upload a CSV file.');
        e.target.value = '';
        return;
      }

      Papa.parse(file, {
        header: true,
        complete: (results) => {
          const headers = results.meta.fields; 
          if (!validateCSVHeaders(headers)) {
            setErrorMessage('Invalid format in CSV. The first row must have headers: "question", "answer"');
            setFlashcards([]);
            setCurrentIndex(0);
            setShowAnswer(false);
            e.target.value = '';
            return;
          }
          setFlashcards(results.data);
          setCurrentIndex(0);
          setShowAnswer(false);
          setErrorMessage('');
        },
        error: () => {
          setErrorMessage('Error parsing CSV file.');
          setFlashcards([]);
          setCurrentIndex(0);
          setShowAnswer(false);
          e.target.value = '';
        }
      });
    }
  };

  const currentColor = colors[currentIndex % colors.length];

  if (flashcards.length === 0) {
    return (
      <div className="flex text-black w-full h-screen items-center justify-center gap-10 flex-col">
        <div className="text-xl text-black font-medium">Welcome to Flashcard generator</div>
        <button
          onClick={handleButtonClick}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Upload CSV
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
        {errorMessage && <div style={{ color: 'red', marginTop: '10px' }}>{errorMessage}</div>}
      </div>
    );
  }

  const card = flashcards[currentIndex];

  return (
    <div className="text-black w-full h-screen items-center flex flex-col justify-center">
      <div className="font-medium text-3xl pb-7">Flash card Generator</div>
      <div
        onClick={flipCard}
        style={{
          cursor: 'pointer',
          width: '70%',
          height: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          userSelect: 'none',
          perspective: '1000px',
          // backgroundColor: currentColor,
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
          fontSize: '18px',
          textAlign: 'center',
        }}
      >
        <div
        
          style={{
            transformStyle: 'preserve-3d',
            transition: 'transform 0.6s',
            transform: showAnswer ? 'rotateY(180deg)' : 'rotateY(0deg)',
            position: 'relative',
            width: '100%',
            height: '100%',
          }}
        >
          <div
            className='text-white rounded-md bg-blue-500'
              style={{
              backfaceVisibility: 'hidden',
              position: 'absolute',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '3%',
            }}
          >
            {card.question || card.Question}
          </div>
          <div
          className='rounded-md bg-green-600 text-white'
            style={{
              backfaceVisibility: 'hidden',
              position: 'absolute',
              width: '100%',
              height: '100%',
              transform: 'rotateY(180deg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '3%',
            }}
          >
            {card.answer || card.Answer}
          </div>
        </div>
      </div>
      <div className="flex w-[70%] justify-center gap-20 pt-10 font-medium">
        <button
          onClick={prevCard}
          disabled={currentIndex === 0}
          className={`border-2 p-2 rounded-md ${currentIndex === 0 ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          Previous
        </button>
        <label className="text-center flex items-center font-bold w-10">{currentIndex + 1}</label>
        <button
          onClick={nextCard}
          disabled={currentIndex === flashcards.length - 1}
          className={`border-2 p-2 rounded-md ${currentIndex === flashcards.length - 1 ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}`}
        >
          Next
        </button>
      </div>
      {errorMessage && <div style={{ color: 'red', marginTop: '10px' }}>{errorMessage}</div>}
    </div>
  );
}
