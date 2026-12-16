import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class Database {
  constructor() { }

  cartlist: {
    Cartid: number,
    ProductId: number,
    ProductName: string,
    productPrice: number,
    productImage: string,
    ProductQuantity: number,
    BackgroundColor: string,
  }[] = []

  transactionHistory: {
    TransactionId: number,
    Product: {
      productid: number,
      ProductName: string,
      productPrice: number,
      productImage: string,
      ProductQuantity: number,
      BackgroundColor: string,
      PaymentMethod: string,
      TransactionDate: Date,
      subtotal : number
    }
  }[] = []

  transactionHis(
    TransactionId: number,
    Product: {
      productid: number,
      ProductName: string,
      productPrice: number,
      productImage: string,
      ProductQuantity: number,
      BackgroundColor: string,
      PaymentMethod: string,
      TransactionDate: Date
      subtotal : number
    }) {
    this.transactionHistory.push({
      TransactionId: TransactionId,
      Product : {
        productid: Product.productid,
        ProductName : Product.ProductName,
        productPrice:Product.productPrice,
        productImage : Product.productImage,
        ProductQuantity : Product.ProductQuantity,
        BackgroundColor : Product.BackgroundColor,
        PaymentMethod : Product.PaymentMethod,
        TransactionDate : Product.TransactionDate,
        subtotal : Product.subtotal
      }
    })
  }

  Addtocart(
    Cartid: number,
    ProductId: number,
    ProductName: string,
    productPrice: number,
    productImage: string,
    ProductQuantity: number,
    BackgroundColor: string,) {
      var gotfood = this.cartlist.find(x => x.ProductId == ProductId)
    if(gotfood){
      gotfood.ProductQuantity += ProductQuantity;
      if (gotfood.ProductQuantity >10 ){
      gotfood.ProductQuantity = 10;
    }
    }
    else {
    this.cartlist.push({
      Cartid: Cartid,
      ProductId: ProductId,
      ProductName: ProductName,
      productPrice: productPrice,
      productImage: productImage,
      ProductQuantity: ProductQuantity,
      BackgroundColor: BackgroundColor
      
    })
    }
  }
  totalcartamount(): number {
    return this.cartlist.reduce((sum, pair) => sum + (pair.productPrice * pair.ProductQuantity), 0);
  }

  CartlistaddQty(Cartid: number) {
    var item = this.cartlist.filter(x => x.Cartid == Cartid)[0] //[0] mean firstordefault
    if (item.ProductQuantity == 10) {
      return;
    }
    item.ProductQuantity++;
  }
  CartlistminusQty(Cartid: number) {
    var item = this.cartlist.filter(x => x.Cartid == Cartid)[0]
    if (item.ProductQuantity == 1) {
      return;
    }
    item.ProductQuantity--;
  }

  removeCardById(cartid: number[]) {
    this.cartlist = this.cartlist.filter(
      x => !cartid.includes(x.Cartid)
    );
  }

  GetProductById(id: number) {
    return this.ProductList.find(s => s.id == id)
    //find = find a things , if didnt find it will send undefiend 
    // filter = find a lot , if didnt find it will send empty array 
  }

  FavList: {
    FavId: number,
    ProductId: number,
    ProductName: string,
    productPrice: number,
    productImage: string,
  }[] = []

  addFav() {
    this.FavList = this.ProductList.filter(e => e.isFav === true)
      .map(e => ({
        FavId: Math.floor(10000 + Math.random() * 90000),
        ProductId: e.id,
        ProductName: e.ProductName,
        productPrice: e.productPrice,
        productImage: e.productImage
      }));
  }
  toogleFav(id: number) {
    var favproduct = this.ProductList.find(s => s.id == id);
    if (favproduct) {
      favproduct.isFav = !favproduct.isFav;
    }
  }

  User: {
    id: number,
    Username: string,
    Password: string,
    UserImage: string,
    Email: string,
    Phonenumber: number,
    address: string
  } = {
      id: 1,
      Username: '123',
      Password: '123456',
      UserImage: "/assets/masterpokemonball-modified.png",
      Email: "123@gmail.com",
      Phonenumber: 60123456789,
      address: "KL Kajang"
    };

  ProductList: {
    id: number,
    ProductName: string,
    productPrice: number,
    productImage: string,
    isFav: boolean,
    ProductDescription: string,
    category: string,
    BackgroundColor: string,
    IngredientList: {
      IngreadientImage: string,
      IngreadientName: string
    }[]
  }[] = [
      {
        id: 1,
        ProductName: 'Classic Burger',
        productPrice: 15.90,
        productImage: '/assets/Burger-modified.png',
        isFav: false,
        ProductDescription: 'Juicy beef burger with fresh lettuce, tomato and cheese.',
        category: 'Western',
        BackgroundColor: '#FFE0B2',
        IngredientList: [
          { IngreadientImage: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=200', IngreadientName: 'Beef' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200', IngreadientName: 'Lettuce' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=200', IngreadientName: 'Cheese' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200', IngreadientName: 'Tomato' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=200', IngreadientName: 'Onion' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=200', IngreadientName: 'Burger Bun' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=200', IngreadientName: 'Salt' }
        ]
      },
      {
        id: 2,
        ProductName: 'Pepperoni Pizza',
        productPrice: 25.90,
        productImage: '/assets/pizza.png',
        isFav: true,
        ProductDescription: 'Italian pizza topped with pepperoni and mozzarella cheese.',
        category: 'Western',
        BackgroundColor: '#FFCDD2',
        IngredientList: [
          { IngreadientImage: 'https://images.unsplash.com/photo-1627626775846-1222fb7f5c7d?w=200', IngreadientName: 'Pepperoni' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=200', IngreadientName: 'Mozzarella Cheese' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200', IngreadientName: 'Tomato Sauce' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200', IngreadientName: 'Pizza Dough' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=200', IngreadientName: 'Onion' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200', IngreadientName: 'Olive Oil' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200', IngreadientName: 'Oregano' }
        ]
      },
      {
        id: 3,
        ProductName: 'Chicken Rice',
        productPrice: 12.90,
        productImage: '/assets/chickenrice.png',
        isFav: false,
        ProductDescription: 'Traditional chicken rice served with fragrant rice.',
        category: 'Asian',
        BackgroundColor: '#FFF9C4',
        IngredientList: [
          { IngreadientImage: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=200', IngreadientName: 'Chicken' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=200', IngreadientName: 'Rice' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=200', IngreadientName: 'Ginger' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200', IngreadientName: 'Cucumber' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200', IngreadientName: 'Tomato' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200', IngreadientName: 'Garlic' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=200', IngreadientName: 'Salt' }
        ]
      },
      {
        id: 4,
        ProductName: 'Caesar Salad',
        productPrice: 14.50,
        productImage: '/assets/CaeserSalad.png',
        isFav: true,
        ProductDescription: 'Fresh and healthy salad with vegetables and dressing.',
        category: 'Western',
        BackgroundColor: '#DCEDC8',
        IngredientList: [
          { IngreadientImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200', IngreadientName: 'Romaine Lettuce' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=200', IngreadientName: 'Parmesan Cheese' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200', IngreadientName: 'Croutons' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200', IngreadientName: 'Cherry Tomato' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200', IngreadientName: 'Garlic' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200', IngreadientName: 'Caesar Dressing' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200', IngreadientName: 'Chicken Breast' }
        ]

      },
      {
        id: 5,
        ProductName: 'French Fries',
        productPrice: 7.90,
        productImage: '/assets/FrenchFries.png',
        isFav: false,
        ProductDescription: 'Golden crispy French fries with a little salt.',
        category: 'Western',
        BackgroundColor: '#FFE0B2',
        IngredientList: [
          { IngreadientImage: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=200', IngreadientName: 'Potato' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=200', IngreadientName: 'Salt' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200', IngreadientName: 'Cooking Oil' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200', IngreadientName: 'Black Pepper' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200', IngreadientName: 'Parsley' }
        ]
      },
      {
        id: 6,
        ProductName: 'Chocolate Cake',
        productPrice: 10.90,
        productImage: '/assets/ChocolateCake.png',
        isFav: true,
        ProductDescription: 'Rich chocolate cake with delicious chocolate cream.',
        category: 'Desserts',
        BackgroundColor: '#D7CCC8',
        IngredientList: [
          { IngreadientImage: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=200', IngreadientName: 'Chocolate' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200', IngreadientName: 'Flour' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=200', IngreadientName: 'Egg' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200', IngreadientName: 'Milk' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=200', IngreadientName: 'Sugar' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200', IngreadientName: 'Butter' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200', IngreadientName: 'Baking Powder' }
        ]
      },
      {
        id: 7,
        ProductName: 'Strawberry Smoothie',
        productPrice: 9.90,
        productImage: '/assets/StrawberrySmoothie.png',
        isFav: false,
        ProductDescription: 'Refreshing strawberry smoothie with milk and yogurt.',
        category: 'Drinks',
        BackgroundColor: '#F8BBD0',
        IngredientList: [
          { IngreadientImage: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=200', IngreadientName: 'Strawberry' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200', IngreadientName: 'Milk' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200', IngreadientName: 'Yogurt' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=200', IngreadientName: 'Honey' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=200', IngreadientName: 'Banana' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1518843875459-f738682238a6?w=200', IngreadientName: 'Ice Cubes' }
        ]
      },
      {
        id: 8,
        ProductName: 'Sushi Platter',
        productPrice: 32.90,
        productImage: '/assets/SushiPlatter.png',
        isFav: true,
        ProductDescription: 'Japanese sushi with fresh salmon and avocado.',
        category: 'Asian',
        BackgroundColor: '#B3E5FC',
        IngredientList: [
          { IngreadientImage: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200', IngreadientName: 'Salmon' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=200', IngreadientName: 'Avocado' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=200', IngreadientName: 'Sushi Rice' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=200', IngreadientName: 'Cucumber' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200', IngreadientName: 'Soy Sauce' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200', IngreadientName: 'Seaweed' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=200', IngreadientName: 'Wasabi' }
        ]

      },
      {
        id: 9,
        ProductName: 'Pancakes',
        productPrice: 13.90,
        productImage: '/assets/Pancakes.png',
        isFav: false,
        ProductDescription: 'Fluffy pancakes served with fresh fruits and syrup.',
        category: 'Dessert',
        BackgroundColor: '#FFF3E0',
        IngredientList: [
          { IngreadientImage: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200', IngreadientName: 'Flour' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=200', IngreadientName: 'Egg' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200', IngreadientName: 'Milk' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=200', IngreadientName: 'Sugar' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200', IngreadientName: 'Butter' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=200', IngreadientName: 'Strawberry' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=200', IngreadientName: 'Banana' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=200', IngreadientName: 'Maple Syrup' }
        ]
      },
      {
        id: 10,
        ProductName: 'Grilled Salmon',
        productPrice: 28.90,
        productImage: '/assets/GrilledSalmon.png',
        isFav: true,
        ProductDescription: 'Grilled salmon served with fresh lemon and vegetables.',
        category: 'Western',
        BackgroundColor: '#FFCCBC',
        IngredientList: [
          { IngreadientImage: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200', IngreadientName: 'Salmon' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?w=200', IngreadientName: 'Vegetables' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=200', IngreadientName: 'Lemon' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200', IngreadientName: 'Olive Oil' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=200', IngreadientName: 'Garlic' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=200', IngreadientName: 'Black Pepper' },
          { IngreadientImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=200', IngreadientName: 'Parsley' }
        ]
      }
    ];
}
