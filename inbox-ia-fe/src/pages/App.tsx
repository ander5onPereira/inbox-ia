import { DescriptionDialog } from '@/components/descriptionDialog';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useForm } from '@/hooks/useForm';
import { CgClose } from 'react-icons/cg';
import { twMerge } from 'tailwind-merge';

function App() {
  const {
    handleSubmit,
    file,
    text,
    loading,
    result,
    handleFile,
    handleText,
    closeDialog,
    removeFile,
    inputRef,
    disabledInputFile,
  } = useForm();

  return (
    <div className='flex pt-28 items-center h-full flex-col'>
      <form
        onSubmit={handleSubmit}
        className='container max-w-96 min-h-96 bg-slate-200/50 shadow-2xl rounded-2xl flex flex-col gap-5 p-8 items-center'
      >
        <img src={'/logo.svg'} className='size-32' />
        <input
          ref={inputRef}
          type='file'
          id='fileUpload'
          className='hidden'
          onChange={handleFile}
          disabled={disabledInputFile}
        />

        <div className='flex flex-col w-full gap-2'>
          {file?.name && (
            <div className='flex justify-between items-center'>
              <span>
                <strong>Arquivo:</strong> {file.name}
              </span>
              <CgClose
                className='hover:text-red-500 size-4 cursor-pointer'
                onClick={removeFile}
              />
            </div>
          )}

          <Button
            type='button'
            className='w-full'
            disabled={disabledInputFile}
            onClick={() => {
              if (disabledInputFile) return;
              inputRef.current?.click();
            }}
          >
            Selecionar arquivo
          </Button>
        </div>
        <Textarea
          placeholder={
            file?.name
              ? 'Remova o arquivo para adicionar um texto'
              : 'Entre com seu conteudo do email'
          }
          className='bg-slate-50 min-h-52'
          value={text || ''}
          onChange={handleText}
          disabled={loading || file?.name ? true : false}
        />
        <Button
          type='submit'
          disabled={loading || (!file?.name && !text) ? true : false}
          className='cursor-pointer w-full'
        >
          {loading ? 'Processando...' : 'Enviar'}
        </Button>
      </form>
      <Dialog open={!!result?.category} onOpenChange={closeDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle
              className={twMerge(
                ' text-2xl text-center capitalize',
                result?.category === 'PRODUTIVO'
                  ? 'text-green-600'
                  : 'text-red-600'
              )}
            >
              {result?.category}
            </DialogTitle>
            <DescriptionDialog
              message={result?.message}
              category={result?.category}
              response={result?.response}
            />
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default App;
