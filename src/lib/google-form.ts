const FORM_BASE = "https://docs.google.com/forms/d/e"

function getFormId(): string {
  const id = process.env.GOOGLE_FORM_ID
  if (!id) throw new Error("GOOGLE_FORM_ID not set")
  return id
}

function getEntryMap(): Record<string, string> {
  try {
    return JSON.parse(process.env.GOOGLE_FORM_ENTRY_MAP || "{}")
  } catch {
    return {}
  }
}

export async function submitToGoogleForm(
  data: Record<string, string>
): Promise<{ success: boolean; error?: string }> {
  const formId = getFormId()
  const entryMap = getEntryMap()

  if (Object.keys(entryMap).length === 0) {
    return { success: false, error: "Entry map not configured" }
  }

  const formBody = new URLSearchParams()
  for (const [key, value] of Object.entries(data)) {
    const entryId = entryMap[key]
    if (entryId && value) {
      formBody.append(entryId, value)
    }
  }

  if (formBody.toString().length === 0) {
    return { success: false, error: "No matching entry IDs found" }
  }

  try {
    const res = await fetch(`${FORM_BASE}/${formId}/formResponse`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formBody.toString(),
    })

    if (!res.ok && res.status !== 200) {
      return { success: false, error: `Google Form responded with ${res.status}` }
    }

    return { success: true }
  } catch (error) {
    return { success: false, error: String(error) }
  }
}
