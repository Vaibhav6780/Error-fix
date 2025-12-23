import {defineCliConfig} from 'sanity/cli'
export default defineCliConfig({
  
  api: {
    projectId: "qi6n3yzs",
    dataset: "production"
  },
  deployment: {
    autoUpdates: true,
  }
})
