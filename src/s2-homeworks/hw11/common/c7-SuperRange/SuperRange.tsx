import React from 'react'
import {Slider, SliderProps} from '@mui/material'

const SuperRange: React.FC<SliderProps> = (props) => {
    return (
        <Slider
            sx={{
                width: 147,
                height: 4,
                padding: '12px 0',
                color: '#00C853',
                '& .MuiSlider-rail': {
                    height: 4,
                    borderRadius: 2,
                    opacity: 1,
                    backgroundColor: '#8D8D8D',
                },
                '& .MuiSlider-track': {
                    height: 4,
                    border: 'none',
                    borderRadius: 2,
                },
                '& .MuiSlider-thumb': {
                    width: 18,
                    height: 18,
                    border: '2px solid #00C853',
                    backgroundColor: '#FFFFFF',
                    boxShadow: 'none',
                    '&:before': {
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        backgroundColor: '#00C853',
                        boxShadow: 'none',
                    },
                    '&:hover, &.Mui-focusVisible': {
                        boxShadow: '0 0 0 8px rgba(0, 200, 83, 0.16)',
                    },
                    '&.Mui-active': {
                        boxShadow: '0 0 0 10px rgba(0, 200, 83, 0.16)',
                    },
                },
            }}
            {...props} // отдаём слайдеру пропсы если они есть (value например там внутри)
        />
    )
}

export default SuperRange
