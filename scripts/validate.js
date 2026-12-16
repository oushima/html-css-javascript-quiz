import { readdir } from 'node:fs/promises'
import validator from 'vnu-jar'

const files = ['index.html', 'style.css']
const folders = ['assets', 'documentation/wireframes']
if (process.argv.includes('--build')) {
  files.push('dist/index.html')
  folders.push('dist/assets')
}

for (const folder of folders) {
  for (const name of await readdir(folder)) {
    if (/\.(css|svg)$/.test(name)) files.push(folder + '/' + name)
  }
}

const report = await validator.vnu.check(['--Werror', '--also-check-css', '--also-check-svg', ...files])
process.stdout.write(report + 'Nu checked ' + files.length + ' files.\n')
