import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);

    const PORT = process.env.PORT || 3000

    app.setGlobalPrefix("api")
    app.enableCors()
    app.listen(PORT, () => {
      console.log("Server is running at: ", PORT);
      
    })
  } catch (error) {
    console.log(error);
  }
}

bootstrap();
