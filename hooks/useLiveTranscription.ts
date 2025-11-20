
import { useState, useEffect, useRef, useCallback } from 'react';
import { TranscriptEntry, Speaker } from '../types';

const MOCK_TRANSCRIPT: Omit<TranscriptEntry, 'timestamp'>[] = [
  { speaker: Speaker.Agent, text: "السلام علیکم، سندھ لیگل ایڈوائزری سے اسد بات کر رہا ہوں۔ میں آپ کی کیا مدد کر سکتا ہوں؟" },
  { speaker: Speaker.Caller, text: "وعلیکم السلام، میرا نام علی ہے۔ مجھے اپنے مالک مکان کے ساتھ ایک مسئلہ ہے۔" },
  { speaker: Speaker.Agent, text: "ٹھیک ہے علی، یہ سن کر افسوس ہوا۔ کیا آپ ریکارڈ کے لیے اپنا شناختی کارڈ نمبر بتا سکتے ہیں؟ یہ کال کوالٹی اور ٹریننگ کے مقاصد کے لیے ریکارڈ کی جا رہی ہے۔" },
  { speaker: Speaker.Caller, text: "جی، یہ 42201-1234567-8 ہے۔" },
  { speaker: Speaker.Agent, text: "شکریہ۔ میں نے یہ نوٹ کر لیا ہے۔ اب، کیا آپ براہ کرم اپنے مالک مکان کے ساتھ صورتحال کی وضاحت کر سکتے ہیں؟" },
  { speaker: Speaker.Caller, text: "وہ مجھے بغیر کسی نوٹس کے نکالنے کی کوشش کر رہا ہے۔ وہ آج صبح آیا اور کہا کہ مجھے کل تک باہر نکلنا ہے۔" },
  { speaker: Speaker.Agent, text: "میں سمجھ گیا۔ کیا آپ کے پاس کرایہ کا تحریری معاہدہ ہے؟" },
  { speaker: Speaker.Caller, text: "جی، میرے پاس ہے۔ اس میں لکھا ہے کہ اسے مجھے ایک مہینے کا نوٹس دینا ہوگا۔" },
  { speaker: Speaker.Agent, text: "یہ بہت اہم ہے۔ سندھ رینٹڈ پریمیسز آرڈیننس کے تحت، وہ قانونی طور پر آپ کو آپ کے معاہدے میں بیان کردہ تحریری نوٹس فراہم کرنے کا پابند ہے۔" },
  { speaker: Speaker.Caller, text: "تو وہ مجھے просто باہر نہیں نکال سکتا؟" },
  { speaker: Speaker.Agent, text: "یہ درست ہے۔ بے دخلی کا عمل قانونی طریقہ کار کے مطابق ہونا چاہیے۔ میں آپ کو مشورہ دوں گا کہ آپ اسے کرایہ کا معاہدہ دکھائیں اور اسے نوٹس کی مدت کی شق کی یاد دلائیں۔" },
  { speaker: Speaker.Caller, text: "ٹھیک ہے، اگر وہ نہیں سنتا تو کیا ہوگا؟" },
  { speaker: Speaker.Agent, text: "تو آپ کا اگلا قدم رینٹ کنٹرولر کے پاس شکایت درج کرانا ہوگا۔ ہم اس کے لیے ابتدائی اقدامات میں آپ کی مدد کر سکتے ہیں۔" },
  { speaker: Speaker.Caller, text: "یہ بہت مددگار ہے۔ آپ کے مشورے کا بہت بہت شکریہ۔" },
  { speaker: Speaker.Agent, text: "خوش آمدید، علی۔ کیا میں آج آپ کی کوئی اور مدد کر سکتا ہوں؟" },
  { speaker: Speaker.Caller, text: "نہیں، ابھی کے لیے بس اتنا ہی ہے۔" },
  { speaker: Speaker.Agent, text: "ٹھیک ہے۔ آپ کا دن اچھا گزرے۔" },
];


export const useLiveTranscription = () => {
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [isLive, setIsLive] = useState(true);
  const intervalRef = useRef<number | null>(null);
  const transcriptIndexRef = useRef(0);
  const startTimeRef = useRef(Date.now());

  const stopTranscription = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsLive(false);
  };

  const startTranscription = useCallback(() => {
    if (intervalRef.current !== null) return;
    setIsLive(true);
    startTimeRef.current = Date.now();
    transcriptIndexRef.current = 0;
    setTranscript([]);

    intervalRef.current = window.setInterval(() => {
      if (transcriptIndexRef.current >= MOCK_TRANSCRIPT.length) {
        stopTranscription();
        return;
      }

      const elapsed = Date.now() - startTimeRef.current;
      const minutes = Math.floor(elapsed / 60000).toString().padStart(2, '0');
      const seconds = Math.floor((elapsed % 60000) / 1000).toString().padStart(2, '0');
      const timestamp = `${minutes}:${seconds}`;

      const newEntry: TranscriptEntry = {
        ...MOCK_TRANSCRIPT[transcriptIndexRef.current],
        timestamp,
      };

      setTranscript(prev => [...prev, newEntry]);
      transcriptIndexRef.current++;
    }, 2500);
  }, []);
  
  const resetTranscript = useCallback(() => {
    stopTranscription();
    setTranscript([]);
    startTranscription();
  }, [startTranscription]);

  useEffect(() => {
    startTranscription();
    return () => stopTranscription();
  }, [startTranscription]);

  return { transcript, isLive, resetTranscript };
};