import Separator from "../Separator";
import MenuItem from "./MenuItem";

const menuItems = [
  {
    imgSrc: "/assets/menu/coffee-1.png",
    name: "Espresso",
    description: "Rich and bold shot of coffee",
    price: 30000,
  },
  {
    imgSrc: "/assets/menu/coffee-2.png",
    name: "Cappuccino",
    description: "Espresso with steamed milk and foam",
    price: 45000,
  },
  {
    imgSrc: "/assets/menu/coffee-3.png",
    name: "Latte",
    description: "Espresso with steamed milk",
    price: 35000,
  },
  {
    imgSrc: "/assets/menu/coffee-4.png",
    name: "Americano",
    description: "Espresso with hot water",
    price: 35000,
  },
  {
    imgSrc: "/assets/menu/coffee-5.png",
    name: "Mocha",
    description: "Espresso with chocolate and steamed milk",
    price: 40000,
  },
  {
    imgSrc: "/assets/menu/coffee-1.png",
    name: "Cafe sữa",
    description: "Espresso with a dollop of foam",
    price: 38000,
  },
  {
    imgSrc: "/assets/menu/coffee-2.png",
    name: "Cafe nâu sữa",
    description: "Espresso with microfoam milk",
    price: 42000,
  },
  {
    imgSrc: "/assets/menu/coffee-3.png",
    name: "Cafe đen đá",
    description: "Chilled coffee over ice",
    price: 30000,
  },
  {
    imgSrc: "/assets/menu/coffee-4.png",
    name: "Trà sữa",
    description: "Espresso shot over vanilla ice cream",
    price: 30000,
  },
  {
    imgSrc: "/assets/menu/coffee-5.png",
    name: "Cacao nóng",
    description: "Coffee with Irish whiskey and cream",
    price: 40000,
  },
] as const;

const Menu = () => {
  return (
    <section className="pt-12 pb-16 xl:pt-16 xl:pb-36">
      <div className="container mx-auto">
        <div className="flex flex-col gap-4 mb-12 xl:mb-24">
          <h2 className="h2 text-center">Our Menu</h2>
          <div className="mb-4">
            <Separator bg="accent" />
          </div>
          <p className="text-center max-w-[620px] mx-auto">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corporis repellat
            culpa voluptate nisi, magnam consectetur atque harum laborum maxime
            voluptatum!
          </p>
        </div>
        {/* menu & btn */}
        <div className="flex flex-col items-center gap-12 xl:gap-24">
          {/* menu */}
          <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-y-8 gap-x-16 place-content-center">
            {menuItems.map((item, index) => {
              const { name, description, price, imgSrc } = item;
              return (
                <MenuItem
                  key={index}
                  name={name}
                  description={description}
                  price={price}
                  imgSrc={imgSrc}
                />
              );
            })}
          </div>
          <button className="btn">View full menu</button>
        </div>
      </div>
    </section>
  );
};

export default Menu;
