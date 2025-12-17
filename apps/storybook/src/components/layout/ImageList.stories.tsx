import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import {
  ImageList,
  ImageListItem,
  ImageListItemBar,
} from "@pegasus/design-system";

const itemData = [
  {
    img: "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e",
    title: "Breakfast",
    author: "@bkristastucchio",
  },
  {
    img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d",
    title: "Burger",
    author: "@rollelflex_graphy726",
  },
  {
    img: "https://images.unsplash.com/photo-1522770179533-24471fcdba45",
    title: "Camera",
    author: "@helloimnik",
  },
  {
    img: "https://images.unsplash.com/photo-1444418776041-9c7e33cc5a9c",
    title: "Coffee",
    author: "@nolanissac",
  },
];

const meta = {
  title: "Layout/ImageList",
  component: ImageList,
  tags: ["autodocs"],
} satisfies Meta<typeof ImageList>;

export default meta;
type Story = StoryObj<typeof meta>;

const imageLoader = ({ src, width }: { src: string; width: number }) => {
  return `${src}?w=${width}&fit=crop&auto=format`;
};

export const Default: Story = {
  args: {
    children: [],
  },
  render: (args) => (
    <ImageList sx={{ width: 500, height: 450 }} cols={2} {...args}>
      {itemData.map((item) => (
        <ImageListItem key={item.img}>
          <Image
            loader={imageLoader}
            src={item.img}
            alt={item.title}
            width={248}
            height={248}
            style={{ objectFit: "cover" }}
          />
          <ImageListItemBar title={item.title} subtitle={item.author} />
        </ImageListItem>
      ))}
    </ImageList>
  ),
};
