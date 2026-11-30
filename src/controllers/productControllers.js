import Product from "../models/Product.js";

class ProductController {
  
  async CreateProduct(req, res) {
    try {
      const { brand, model, title, description, price, quantity, storage, color, screen, camera, battery, os, cpu, ram } = req.body;

      const newProduct = await Product.create({
        brand,
        model,
        title,
        description,
        price,
        quantity,
        storage,
        color,
        specs: {
          screen,
          camera,
          battery,
          os,
          cpu,
          ram,
        },
      });

      res.status(200).json(newProduct);
    } catch (err) {
      res.status(500).json("Ошибка при добавлении товара: " + err);
    }
  }

  // ПОЛУЧЕНИЕ
  async getAllProducts(req, res) {
    try {
      const products = await Product.find();
      res.status(200).json(products);
    } catch (err) {
      res.status(500).json("Ошибка при получении товаров: " + err);
    }
  }


  // ИЗМЕНЕНИЕ
  async updateProduct(req, res) {
    try {
      const { id } = req.params;
      const { brand, model, title, description, price, quantity, storage, color, screen, camera, battery, os, cpu, ram } = req.body;

      const product = await Product.findByIdAndUpdate(
        id,
        {
          brand,
          model,
          title,
          description,
          price,
          quantity,
          storage,
          color,
          specs: {
            screen,
            camera,
            battery,
            os,
            cpu,
            ram,
          },
        },
        { new: true }
      );

      if (!product) {
        return res.status(404).json("Товар не найден");
      }

      res.status(200).json(product);
    } catch (err) {
      res.status(500).json("Ошибка при изменении товара: " + err);
    }
  }



  //. Удаление  по ID
  async deleteProduct(req, res) {
    try {
      const { id } = req.params;
      const product = await Product.findByIdAndDelete(id);

      if (!product) {
        return res.status(404).json("Товар не найден");
      }

      res.status(200).json("Товар успешно удален");
    } catch (err) {
      res.status(500).json("Ошибка при удалении товара: " + err);
    }
  }


}

export default new ProductController();
