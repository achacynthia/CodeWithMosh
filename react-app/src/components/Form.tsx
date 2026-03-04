import React, { FormEvent, useRef } from 'react'
import { useState } from 'react'
import { FieldValues, useForm } from 'react-hook-form' 
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
    description: z.string().min(3, 'The description is required'),
    amount: z.number({invalid_type_error: 'Amount field is required'}).min(0.01, 'The amount must be greater than 0'),
     category: z.string().min(3, 'The category is required'),
})

type formData = z.infer<typeof schema>;

 interface FormData {
    name: string;
    age: number;
}



const Form = () => {

  const { register, handleSubmit, formState: { errors, isValid } } = useForm<formData>({ resolver: zodResolver(schema) });
  console.log(register('description'));
  
  const onSubmit = (data: formData) => {
    console.log(data);
  }
 

 
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <input 
            id="description" 
            {...register('description')}
            className="form-control"
            
            />
            {errors.description && (<p className='text-danger'>{errors.description.message}</p>)}
           
        </div>
        <div className="mb-3">
            <label htmlFor="amount" className="form-label">Amount</label>
            <input 
            {...register('amount', { valueAsNumber: true })}
            id="amount" 
            type="number"  
            className="form-control"
            
            />
            {errors.amount && (<p className='text-danger'>{errors.amount.message}</p>)}
        </div>
          <div className="mb-3">
            <label htmlFor="category" className="form-label">Category</label>
            <input 
            {...register('category')}
            id="category" 
            type="text"  
            className="form-control"
            
            />
            {errors.category && (<p className='text-danger'>{errors.category.message}</p>)}
        </div>
        <button disabled={!isValid} className="btn btn-primary">Submit</button>
    </form>
  )
}

export default Form