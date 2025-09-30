import { toastError } from '@/utils/notifications';
import { useRef, useState } from 'react';

export function useForm() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError(null);
      setResult(null);

      const formData = new FormData();
      if (file) {
        formData.append('file', file);
      }
      formData.append('emailText', text);

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/classify`, {
        method: 'POST',
        body: formData,
        headers: {
          'x-api-key': import.meta.env.VITE_API_KEY,
        },
      });

      if (!res.ok) {
        throw new Error(`Erro: ${res.statusText}`);
      }

      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      toastError({ content: 'Ocorrerreu um erro ao enviar o email.' });
      console.error('submit form');
      await fetch(`${import.meta.env.VITE_API_URL}/error`, {
        method: 'POST',
        body: JSON.stringify(err),
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': import.meta.env.VITE_API_KEY,
        },
      });
      setResult(null);
    } finally {
      setLoading(false);
      setText('');
      setFile(null);
    }
  };
  function handleFile(value: React.ChangeEvent<HTMLInputElement>) {
    setFile(value.target.files?.[0] || null);
  }
  function handleText(value: React.ChangeEvent<HTMLTextAreaElement>) {
    setText(value.target.value);
  }
  function closeDialog() {
    setResult(null);
  }
  function removeFile() {
    setFile(null);
  }
  const disabledInputFile = loading || text.length > 0;
  return {
    file,
    text,
    loading,
    result,
    error,
    handleSubmit,
    handleText,
    handleFile,
    closeDialog,
    removeFile,
    inputRef,
    disabledInputFile,
  };
}
