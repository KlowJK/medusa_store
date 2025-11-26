import { declineTransferRequest } from "@lib/data/orders"
import { Heading, Text } from "@medusajs/ui"
import TransferImage from "@modules/order/components/transfer-image"

export default async function TransferPage({
  params,
}: {
  params: { id: string; token: string }
}) {
  const { id, token } = params

  const { success, error } = await declineTransferRequest(id, token)

  return (
    <div className="flex flex-col gap-y-4 items-start w-2/5 mx-auto mt-10 mb-20">
      <TransferImage />
      <div className="flex flex-col gap-y-6">
        {success && (
          <>
            <Heading level="h1" className="text-xl text-zinc-900">
              Đã từ chối chuyển đơn hàng!
            </Heading>
            <Text className="text-zinc-600">
              Việc chuyển quyền của đơn hàng {id} đã được từ chối.
            </Text>
          </>
        )}
        {!success && (
          <>
            <Text className="text-zinc-600">
              Đã xảy ra lỗi khi từ chối chuyển quyền. Vui lòng thử lại.
            </Text>
            {error && <Text className="text-red-500">Lỗi: {error}</Text>}
          </>
        )}
      </div>
    </div>
  )
}
