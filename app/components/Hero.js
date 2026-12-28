import React from 'react';
import Box from '@mui/material/Box';
import Image from 'next/image';
import Typography from '@mui/material/Typography';
import { Model, RenderField } from '@craftercms/experience-builder/react';

export default function Hero(props) {
  const { model } = props;
  return (
    <Model model={model} component={Box} sx={{ position: 'relative', overflow: 'hidden' }}>
      <RenderField
        alt=""
        fill
        priority
        sizes="100vw"
        unoptimized
        style={{ objectFit: 'cover', objectPosition: 'center' }}
        renderTarget="src"
        model={model}
        component={Image}
        fieldId="background_s"
        render={(img) => (img ? `${process.env.NEXT_PUBLIC_CRAFTERCMS_HOST_NAME}${img}` : '')}
      />
      <RenderField
        model={model}
        fieldId="title_s"
        component={Typography}
        gutterBottom
        variant="h2"
        sx={{ position: 'relative', color: '#fff', m: 10 }}
        align="center"
      />
    </Model>
  );
}
