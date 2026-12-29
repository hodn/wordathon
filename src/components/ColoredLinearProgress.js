import React from 'react';
import LinearProgress from '@mui/material/LinearProgress';
import { styled } from '@mui/material/styles';
import { tokens } from '../theme';

const CustomizedProgress = styled(LinearProgress)(() => ({
  height: 3,
  backgroundColor: tokens.secondaryTint,
  '& .MuiLinearProgress-bar': {
    backgroundColor: tokens.orange,
  },
}));

const ColoredLinearProgress = (props) => <CustomizedProgress {...props} />;

export default ColoredLinearProgress;
