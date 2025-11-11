import {
  Button,
  createDisclosure,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  VStack,
} from "@hope-ui/solid"
import { createSignal, onCleanup } from "solid-js"
import { useT, useRouter, useFetch } from "~/hooks"
import {
  bus,
  fsBaiduSaveShare,
  handleRespWithNotifySuccess,
  notify,
} from "~/utils"

export const BaiduSaveShare = () => {
  const t = useT()
  const { pathname } = useRouter()
  const { isOpen, onOpen, onClose } = createDisclosure()
  const [shareUrl, setShareUrl] = createSignal("")
  const [sharePassword, setSharePassword] = createSignal("")
  const [loading, saveShare] = useFetch(fsBaiduSaveShare)

  const reset = () => {
    setShareUrl("")
    setSharePassword("")
  }

  const handler = (name: string) => {
    if (name === "baiduSaveShare") {
      onOpen()
    }
  }

  bus.on("tool", handler)
  onCleanup(() => bus.off("tool", handler))

  const closeModal = () => {
    reset()
    onClose()
  }

  const submit = async () => {
    if (!shareUrl().trim()) {
      notify.warning(t("global.empty_input"))
      return
    }
    const resp = await saveShare(
      pathname(),
      shareUrl().trim(),
      sharePassword().trim() || undefined,
    )
    handleRespWithNotifySuccess(resp, () => {
      closeModal()
    })
  }

  return (
    <Modal opened={isOpen()} onClose={closeModal} blockScrollOnMount={false}>
      <ModalOverlay />
      <ModalContent>
        <ModalCloseButton />
        <ModalHeader>{t("home.toolbar.baidu_save_share")}</ModalHeader>
        <ModalBody>
          <VStack spacing="$3">
            <FormControl required>
              <FormLabel>{t("home.toolbar.baidu_save_share_link")}</FormLabel>
              <Input
                value={shareUrl()}
                placeholder={t("home.toolbar.baidu_save_share_placeholder")}
                onInput={(e) => setShareUrl(e.currentTarget.value)}
              />
            </FormControl>
            <FormControl>
              <FormLabel>
                {t("home.toolbar.baidu_save_share_password")}
              </FormLabel>
              <Input
                value={sharePassword()}
                placeholder={t(
                  "home.toolbar.baidu_save_share_password_placeholder",
                )}
                onInput={(e) => setSharePassword(e.currentTarget.value)}
              />
            </FormControl>
          </VStack>
        </ModalBody>
        <ModalFooter display="flex" gap="$2">
          <Button onClick={closeModal} colorScheme="neutral">
            {t("global.cancel")}
          </Button>
          <Button loading={loading()} onClick={submit}>
            {t("global.ok")}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  )
}
