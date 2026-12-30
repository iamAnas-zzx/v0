import { Template, waitForURL } from 'e2b'

const uiComponents = [
  'accordion', 'alert', 'alert-dialog', 'aspect-ratio', 'avatar', 'badge',
  'breadcrumb', 'button', 'button-group', 'calendar', 'card', 'carousel',
  'chart', 'checkbox', 'collapsible', 'command', 'context-menu', 'dialog',
  'drawer', 'dropdown-menu', 'empty', 'field', 'form', 'hover-card', 'input',
  'input-group', 'input-otp', 'item', 'kbd', 'label', 'menubar', 'navigation-menu',
  'pagination', 'popover', 'progress', 'radio-group', 'resizable', 'scroll-area',
  'select', 'separator', 'sheet', 'sidebar', 'skeleton', 'slider', 'sonner',
  'spinner', 'switch', 'table', 'tabs', 'textarea', 'toggle', 'toggle-group', 'tooltip',
]

export const template = Template({ fileContextPath: import.meta.dirname })
  .fromImage('node:22-slim')
  .setUser('root')
  .setWorkdir('/')
  .runCmd('apt-get update && apt-get install -y curl && apt-get clean && rm -rf /var/lib/apt/lists/*')
  .copy('compile_page.sh', '/compile_page.sh')
  .runCmd('chmod +x /compile_page.sh')
  .setWorkdir('/home/user/nextjs-app')
  .runCmd('npx --yes create-next-app@16.1.1 . --yes')
  .runCmd('npx --yes shadcn@2.6.3 init --yes -b neutral --force')
  .runCmd(`npx --yes shadcn@2.6.3 add --yes ${uiComponents.join(" ")}`)
  .runCmd('npm install --save-dev --save-exact tw-animate-css@1.4.0')
  .runCmd('cp -a . /home/user/ && chown -R user:user /home/user')
  .setWorkdir('/home/user')
  .runCmd('rm -rf nextjs-app')
  .setUser('user')
  .setStartCmd('bash /compile_page.sh', waitForURL('http://127.0.0.1:3000/'))
