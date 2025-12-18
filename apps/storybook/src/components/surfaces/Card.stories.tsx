import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  CardHeader,
  CardMedia,
} from "@pegasus/design-system";

const meta = {
  title: "Surfaces/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["elevation", "outlined"],
    },
    elevation: {
      control: { type: "range", min: 0, max: 24, step: 1 },
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: "elevation",
    elevation: 1,
  },
  render: (args) => (
    <Card sx={{ minWidth: 275 }} {...args}>
      <CardContent>
        <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
          Word of the Day
        </Typography>
        <Typography variant="h5" component="div">
          Brave
        </Typography>
        <Typography sx={{ mb: 1.5 }} color="text.secondary">
          adjective
        </Typography>
        <Typography variant="body2">
          ready to face and endure danger or pain; showing courage.
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  ),
};

export const Complex: Story = {
  args: {
    variant: "elevation",
    elevation: 2,
  },
  render: (args) => (
    <Card sx={{ maxWidth: 345 }} {...args}>
      <CardHeader
        title="Shrimp and Chorizo Paella"
        subheader="September 14, 2016"
      />
      <CardMedia
        component="img"
        sx={{ height: 194 }}
        image="https://mui.com/static/images/cards/paella.jpg"
        alt="Paella dish"
      />
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          This impressive paella is a perfect party dish and a fun meal to cook
          together with your guests. Add 1 cup of frozen peas along with the
          mussels, if you like.
        </Typography>
      </CardContent>
      <CardActions disableSpacing>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
  ),
};

export const Outlined: Story = {
  args: {
    variant: "outlined",
  },
  render: (args) => (
    <Card sx={{ minWidth: 275 }} {...args}>
      <CardContent>
        <Typography variant="h5" component="div">
          Outlined Card
        </Typography>
        <Typography variant="body2">
          This card has an outlined variant.
        </Typography>
      </CardContent>
    </Card>
  ),
};
