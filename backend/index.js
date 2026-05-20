/* eslint-disable no-undef */
import app from './app.js'

app.listen(process.env.PORT || 8000,()=>{
    console.log(`app was ruuning on port ${process.env.PORT}`);
    
})