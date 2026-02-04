const uploadForm = document.getElementById("uploadForm");
const siteNameInput = document.getElementById("siteName");
const filesInput = document.getElementById("files");
const urlPrefix = document.getElementById("urlPrefix");
const resultDialog = document.getElementById("resultDialog");
const resultUrl = document.getElementById("resultUrl");
const copyBtn = document.getElementById("copyBtn");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");

const updatePrefix = () => {
  urlPrefix.textContent = `${window.location.origin}/sites/`;
};

updatePrefix();

uploadForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!siteNameInput.value.trim()) {
    siteNameInput.focus();
    return;
  }

  if (!filesInput.files.length) {
    filesInput.focus();
    return;
  }

  const formData = new FormData();
  formData.append("siteName", siteNameInput.value.trim());
  Array.from(filesInput.files).forEach((file) => {
    formData.append("files", file);
  });

  try {
    const response = await fetch("/upload", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Upload failed");
    }

    resultUrl.value = result.url;
    resultDialog.showModal();
  } catch (error) {
    alert(error.message);
  }
});

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(resultUrl.value);
  copyBtn.textContent = "Copied";
  setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1500);
});

openBtn.addEventListener("click", () => {
  window.open(resultUrl.value, "_blank");
});

closeBtn.addEventListener("click", () => {
  resultDialog.close();
});
