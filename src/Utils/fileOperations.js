export const loadFile = (callback) => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.md,.txt';

  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      console.log("File read successfully");
      callback(event.target.result);
    };
    reader.readAsText(file);
  };
  input.click();
};

export const saveFile = (content) => {
  if (!content) return alert("Editor is empty!");
  
  const blob = new Blob([content], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'markdown-export.md';
  link.click();
  URL.revokeObjectURL(url);
  console.log("Download triggered");
};