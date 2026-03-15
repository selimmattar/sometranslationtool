import { TranslationEditor } from "@/features/translations/components/translation-editor"

interface Props {
  params: Promise<{ projectId: string }>
}

export default async function TranslationsPage({ params }: Props) {
  const { projectId } = await params
  return (
    <div className="h-[calc(100vh-12rem)]">
      <TranslationEditor projectId={projectId} />
    </div>
  )
}
