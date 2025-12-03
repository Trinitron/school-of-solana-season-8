'use client'
import { useGetDiscographyAccountsQuery } from "../jukeboxdapp/data-access/use-get-discography-accounts-query";
import { AppAlert } from "@/components/app-alert";
import { useSolana } from "@/components/solana/use-solana";
import { useDeleteDiscographyMutation } from "../jukeboxdapp/data-access/use-delete-discography-mutation";
//import { Button } from "@/components/ui/button";
import { UiWalletAccount } from "@wallet-ui/react";
import { AlertDescription } from "@/components/ui/alert";
// import { Card, CardContent, CardFooter } from "@/components/ui/card";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";
import { Address } from 'gill'; // Added import

export default function MusicLibraryFeature() {
  const { cluster, account } = useSolana();
  const query = useGetDiscographyAccountsQuery();
  const deleteDiscographyMutation = useDeleteDiscographyMutation({
    account: account as UiWalletAccount,
  });

  if (query.isLoading) {
    return <span className="loading loading-spinner loading-lg"></span>;
  }
  if (!query.data?.length) {
    return (
      <AppAlert
        action={
          <AlertDescription>
            No discography accounts found on {cluster.label}. Be sure to create
            one first.
          </AlertDescription>
        }
      >
        No discography found
      </AppAlert>
    );
  }
  return (
      <div className="flex justify-center py-8">
        {/* <Carousel className="w-full max-w-xs">
          <CarouselContent>
            {query.data.map((account) => (
              <CarouselItem key={account.address}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex aspect-square items-center justify-center p-6">
                      <div>
                        <h2 className="text-lg font-bold">
                          {account.data.album}
                        </h2>
                        <p className="text-gray-500">{account.data.artist}</p>
                        <p>{account.data.songName}</p>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-between">
                      <Button
                        variant="outline"
                        onClick={() => alert("Update not implemented yet")}
                      >
                        Update
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() =>
                          deleteDiscographyMutation.mutateAsync({
                            discography: account.address as Address<string>,
                          })
                        }
                        disabled={deleteDiscographyMutation.isPending}
                      >
                        Delete
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel> */}
      </div>
  );
}
