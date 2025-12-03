import { useSolana } from '@/components/solana/use-solana'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { toastTx } from '@/components/toast-tx'
import { UiWalletAccount, useWalletUiSigner } from '@wallet-ui/react'
import { useWalletUiSignAndSend } from '@wallet-ui/react-gill'
import { getCreateDiscographyInstructionAsync } from '@project/anchor'

interface CreateDiscographyOptions {
  album: string;
  artist: string;
  songName: string;
  songUrl: string;
}

export function useCreateDiscographyMutation({ account }: { account: UiWalletAccount }) {
  const { cluster, client } = useSolana()
  const queryClient = useQueryClient()
  const txSigner = useWalletUiSigner({ account })
  const signAndSend = useWalletUiSignAndSend()

  return useMutation({
    mutationFn: async ({ album, artist, songName, songUrl }: CreateDiscographyOptions) => {
      // Get the instruction from Codama-generated client (async version derives PDA automatically)
      const instruction = await getCreateDiscographyInstructionAsync({
        payer: txSigner,
        album,
        artist,
        songName,
        songUrl,
      })

      // Send using gill's signAndSend
      const signature = await signAndSend(instruction, txSigner)
      return signature
    },
    onSuccess: (signature) => {
      toastTx(signature);
    },
    onError: (err) => {
      toast.error('Failed to create discography');
      console.error(err);
    },
  });
}
