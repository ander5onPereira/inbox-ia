import { GiCheckMark } from 'react-icons/gi';
import { DialogDescription } from './ui/dialog';
import { CgClose } from 'react-icons/cg';
import { twMerge } from 'tailwind-merge';
interface Props {
  message: string;
  category: 'PRODUTIVO' | 'IMPRODUTIVO';
  response: string;
}
export function DescriptionDialog({ message, category, response }: Props) {
  return (
    <DialogDescription asChild>
      <div className='flex justify-center items-center gap-2 flex-col'>
        <div className='flex justify-center items-center gap-5 w-full'>
          {category === 'PRODUTIVO' ? (
            <GiCheckMark className='size-36 text-green-600' />
          ) : (
            <CgClose className='size-36 text-red-600' />
          )}
          <div className='flex flex-col gap-2 w-full'>
            <span className='text-base text-center'>{message}</span>
          </div>
        </div>
        <strong className={twMerge('text-base', !response && 'hidden')}>
          Sugestão de resposta
        </strong>
        <span className={'text-base text-center font-bold italic'}>
          {response}
        </span>
      </div>
    </DialogDescription>
  );
}
