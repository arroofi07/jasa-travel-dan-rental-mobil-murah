export function ThemeScript() {
  const code = `try{var s=localStorage.getItem('theme');if(s==='dark'){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
