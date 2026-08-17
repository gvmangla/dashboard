
// import React, { useState, useEffect } from 'react';
// import {
//   Layout,
//   Menu,
//   Card,
//   Table,
//   Button,
//   Modal,
//   Form,
//   Input,
//   InputNumber,
//   Select,
//   Space,
//   Popconfirm,
//   message,
//   Row,
//   Col,
//   Statistic,
//   Tag,
//   Tabs,
//   DatePicker,
//   Upload,
//   Switch,
//   Divider,
//   Badge,
//   Typography,
//   Drawer
// } from 'antd';
// import {
//   ShoppingCartOutlined,
//   AppstoreOutlined,
//   TagsOutlined,
//   GiftOutlined,
//   DashboardOutlined,
//   PlusOutlined,
//   EditOutlined,
//   DeleteOutlined,
//   EyeOutlined,
//   UploadOutlined,
//   DollarOutlined,
//   ShoppingOutlined,
//   UserOutlined,
//   BarChartOutlined
// } from '@ant-design/icons';
// import { categoryService, productService } from '../services';
// import { useApiEnhanced } from '../hooks/useApiEnhanced';
// import { toast } from 'react-toastify';

// const { Header, Sider, Content } = Layout;
// const { Option } = Select;
// const { TextArea } = Input;
// const { Title, Text } = Typography;
// const { TabPane } = Tabs;
// const ProductsSection = () => {

//    const { 
//     data: productsList, 
//     loading, 
//     error, 
//     execute: refetchProducts 
//   } = useApiEnhanced(
//     () => productService.getProducts({ page: 1, limit: 10 }),
//     true // Load immediately
//   );

//    const { 
//     data: categoriesList, 
//     loading:categoriesLoading, 
//     error:categoryError, 
//     execute: refetchProductsCategory 
//   } = useApiEnhanced(
//     () => categoryService.getCategories({ page: 1, limit: 10 }),
//     true // Load immediately
//   );

//   const { 
//     loading: creating, 
//     execute: createProduct 
//   } = useApiEnhanced(
//     (productData) => productService.createProduct(productData),
//     {immediate:false} // Don't execute on mount
//   );
//  const { 
//     loading: editing, 
//     execute: editProduct 
//   } = useApiEnhanced(
//     (id,productData) => productService.updateProduct(id,productData),
//     {immediate:false} // Don't execute on mount
//   );

//    const { 
//     loading: deleting, 
//     execute: deleteProduct 
//   } = useApiEnhanced(
//     (id) => productService.deleteProduct(id),
//     {immediate:false} // Don't execute on mount
//   );

//   const [products, setProducts] = useState([]);


 
//   console.log(products,"productsList")
//   useEffect(()=>{
//     if(!loading) setProducts(productsList?.data)
      
//   },[loading])
// // [
// //     { 
// //       key: '1', 
// //       name: 'iPhone 13', 
// //       category: 'Electronics', 
// //       price: 999, 
// //       stock: 50, 
// //       status: 'Active',
// //       image: 'https://via.placeholder.com/100',
// //       isNew: true,
// //       isHotDeal: false,
// //       isFeatured: true
// //     },
// //     { 
// //       key: '2', 
// //       name: 'Samsung TV', 
// //       category: 'Electronics', 
// //       price: 1299, 
// //       stock: 20, 
// //       status: 'Active',
// //       image: 'https://via.placeholder.com/100',
// //       isNew: false,
// //       isHotDeal: true,
// //       isFeatured: false
// //     },
// //     { 
// //       key: '3', 
// //       name: 'Nike Shoes', 
// //       category: 'Fashion', 
// //       price: 199, 
// //       stock: 100, 
// //       status: 'Active',
// //       image: 'https://via.placeholder.com/100',
// //       isNew: true,
// //       isHotDeal: true,
// //       isFeatured: true
// //     },
// //     { 
// //       key: '4', 
// //       name: 'Coffee Maker', 
// //       category: 'Appliances', 
// //       price: 89, 
// //       stock: 0, 
// //       status: 'Out of Stock',
// //       image: 'https://via.placeholder.com/100',
// //       isNew: false,
// //       isHotDeal: false,
// //       isFeatured: false
// //     },
// //   ]

//   const [modalVisible, setModalVisible] = useState(false);
//   const [editingProduct, setEditingProduct] = useState(null);
//   const [imageUrl, setImageUrl] = useState('');
//   const [imageGalleryVisible, setImageGalleryVisible] = useState(false);
//   const [selectedImageSource, setSelectedImageSource] = useState('upload');
//   const [imageFile, setImageFile] = useState(null);

//   const [form] = Form.useForm();

//   // Mock previous images gallery
//   const previousImages = [
//     'https://via.placeholder.com/150/FF0000/FFFFFF?text=Product1',
//     'https://via.placeholder.com/150/00FF00/FFFFFF?text=Product2',
//     'https://via.placeholder.com/150/0000FF/FFFFFF?text=Product3',
//     'https://via.placeholder.com/150/FFFF00/000000?text=Product4',
//     'https://via.placeholder.com/150/FF00FF/FFFFFF?text=Product5',
//     'https://via.placeholder.com/150/00FFFF/000000?text=Product6',
//   ];
// const handleImageUpload = (info) => {
//     const file = info.file.originFileObj || info.file;
    
//     // Store the actual file object
//     setImageFile(file);
    
//     // Create preview URL
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       setImageUrl(e.target.result);
//     };
//     reader.readAsDataURL(file);
//   };

//    const customUpload = ({ file, onSuccess }) => {
//     // Just store the file, don't upload yet
//     setTimeout(() => {
//       onSuccess("ok");
//     }, 0);
//   };

//   const columns = [
//     {
//       title: 'Image',
//       dataIndex: 'images',
//       key: 'images',
//       render: (image) => (
//         <img src={image.length>0 ?image[0]?.url:'' || 'https://via.placeholder.com/50'} alt="Product" style={{ width: 50, height: 50, objectFit: 'cover' }} />
//       ),
//     },
//     { title: 'Name', dataIndex: 'name', key: 'name' },
//     { title: 'Category', dataIndex: 'category', key: 'category', render: (_, record) => 
//      `${record?.category?.name||'-'}`
//      },
//     { title: 'Price', dataIndex: 'price', key: 'price', render: (price) => `${price}` },
//     { title: 'Stock', dataIndex: 'stock', key: 'stock' },
//     {
//       title: 'Tags',
//       key: 'tags',
//       render: (_, record) => (
//         <Space size={[0, 8]} wrap>
//           {record.isNew && <Tag color="green">New</Tag>}
//           {record.isHotDeal && <Tag color="red">Hot Deal</Tag>}
//           {record.isFeatured && <Tag color="gold">Featured</Tag>}
//         </Space>
//       ),
//     },
//     {
//       title: 'Status',
//       dataIndex: 'status',
//       key: 'status',
//       render: (status) => (
//         <Tag color={status === 'Active' ? 'green' : 'red'}>{status}</Tag>
//       ),
//     },
//     {
//       title: 'Actions',
//       key: 'actions',
//       render: (_, record) => (
//         <Space>
//           <Button icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small">
//             Edit
//           </Button>
//           <Popconfirm
//             title="Are you sure you want to delete this product?"
//             onConfirm={() => handleDelete(record._id)}
//           >
//             <Button icon={<DeleteOutlined />} danger size="small">
//               Delete
//             </Button>
//           </Popconfirm>
//         </Space>
//       ),
//     },
//   ];

//   const handleEdit = (product) => {
//     setEditingProduct(product);
//     setImageUrl(product.image || '');
//     form.setFieldsValue(product);
//     setModalVisible(true);
//   };

//   const handleDelete = async (id) => {
//   try {
  

//     let res = await deleteProduct(id)
//     if(!res?.success) return toast.error(res?.message)
//     setProducts(products.filter((p) => p._id !== id));
//     toast.success(res?.message||'Product deleted successfully');
//     } catch (error) {
//   return toast.error(error?.response?.data?.message)
// }
//   };

 

//   const handleSelectFromGallery = (image) => {
//     setImageUrl(image);
//     setImageGalleryVisible(false);
//     message.success('Image selected from gallery');
//   };

//   // const handleSubmit = async (values) => {
//   //   const productData = { 
//   //     ...values, 
//   //     image: imageUrl || 'https://via.placeholder.com/100',
//   //     status: values.stock > 0 ? 'Active' : 'Out of Stock'
//   //   };
    
//   //   if (editingProduct) {
//   //     // setProducts(products.map((p) => (p.key === editingProduct.key ? { ...productData, key: p.key } : p)));
//   //     message.success('Product updated successfully');
//   //   } else {
//   //     const newProduct = { ...productData, key: Date.now().toString() };
  
//   //    const result = await  createProduct(values)
//   //    console.log(result,"result")
//   //     setProducts([...products, newProduct]);
//   //     message.success('Product added successfully');
//   //   }
//   //   setModalVisible(false);
//   //   form.resetFields();
//   //   setEditingProduct(null);
//   //   setImageUrl('');
//   // };



//    const handleSubmit = async (values) => {
//     // setLoading(true);
//     try {
//         console.log(values,"form submit")

//       // Create FormData for multipart upload
//       const formData = new FormData();
      
//       // Add all text fields
//       formData.append('name', values.name);
//       formData.append('description', values.description || '');
//       formData.append('price', values.price);
//       formData.append('stock', values.stock);
//       formData.append('isNew', values.isNew || false);
//       formData.append('isHotDeal', values.isHotDeal || false);
//       formData.append('isFeatured', values.isFeatured || false);
//       // Add image if exists
//       if (imageFile) {
//         formData.append('image', imageFile);
//       }
//       if(editingProduct && values.category?._id) 
//         formData.append('category', values.category?._id);
//       else 
//        formData.append('category', values.category);

//       console.log(values,"datatata")
 
//       let result;
//       if (editingProduct) {
//         result = await editProduct(editingProduct._id, formData);
//          if(!result?.success) return toast.error(result?.message||'Something went wrong!')
//           refetchProducts()
//         toast.success('Product updated successfully');
//       } else {
//         result = await createProduct(formData);
//          const newProduct = { ...values, key: Date.now().toString() };
//          if(!result?.success) return toast.error(result?.message||'Something went wrong!')
//         setProducts([...products, result?.data]);

//         toast.success('Product created successfully');
//       }
//       console.log(result,"result create")
//       // Reset form
//       form.resetFields();
//       setImageFile(null);
//       setImageUrl('');
      
//       // Call success callback
//       // if (onSuccess) {
//       //   onSuccess(result);
//       // }
      
//       // onCancel();
//     } catch (error) {
//       console.error('Error saving product:', error);
//       toast.error(error.response?.data?.message || 'Failed to save product');
//     } finally {
//       // setLoading(false);
//     }
//   };

//   return (
//     <div>
//       <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
//         <Title level={3}>Products Management</Title>
//         <Button
//           type="primary"
//           icon={<PlusOutlined />}
//           onClick={() => {
//             setEditingProduct(null);
//             form.resetFields();
//             setImageUrl('');
//             setModalVisible(true);
//           }}
//         >
//           Add Product
//         </Button>
//       </div>
//       <Table columns={columns} dataSource={products} />

//       <Modal
//         title={editingProduct ? 'Edit Product' : 'Add Product'}
//         visible={modalVisible}
//         onCancel={() => {
//           setModalVisible(false);
//           form.resetFields();
//           setEditingProduct(null);
//           setImageUrl('');
//         }}
//         footer={null}
//         width={700}
//       >
//         <Form form={form} layout="vertical" onFinish={handleSubmit}>
//           <Row gutter={16}>
//             <Col span={12}>
//               <Form.Item name="name" label="Product Name" rules={[{ required: true }]}>
//                 <Input placeholder="Enter product name" />
//               </Form.Item>
//             </Col>
//             <Col span={12}>
//               <Form.Item name="category" label="Category" rules={[{ required: true }]}>
//                 <Select placeholder="Select category">
//                   {
//                     categoriesList?.data?.map(x=>{
//                       return <Option value={x?._id}>{x?.name}</Option>
//                     })
//                   }
                
//                   {/* <Option value="Fashion">Fashion</Option>
//                   <Option value="Appliances">Appliances</Option>
//                   <Option value="Books">Books</Option> */}
//                 </Select>
//               </Form.Item>
//             </Col>
//           </Row>
          
//           <Row gutter={16}>
//             <Col span={12}>
//               <Form.Item name="price" label="Price" rules={[{ required: true }]}>
//                 <InputNumber style={{ width: '100%' }} placeholder="Enter price" min={0} prefix="$" />
//               </Form.Item>
//             </Col>
//             <Col span={12}>
//               <Form.Item name="stock" label="Stock" rules={[{ required: true }]}>
//                 <InputNumber style={{ width: '100%' }} placeholder="Enter stock quantity" min={0} />
//               </Form.Item>
//             </Col>
//           </Row>

//           <Form.Item label="Product Image">
//             <Tabs activeKey={selectedImageSource} onChange={setSelectedImageSource}>
//               <TabPane tab="Upload New" key="upload">
//                 <Upload
//                   name="avatar"
//                   listType="picture-card"
//                   className="avatar-uploader"
//                   showUploadList={false}
//                   // action="/upload"
//                   onChange={handleImageUpload}
//                 >
//                   {imageUrl ? (
//                     <img src={imageUrl} alt="Product" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
//                   ) : (
//                     <div>
//                       <PlusOutlined />
//                       <div style={{ marginTop: 8 }}>Upload</div>
//                     </div>
//                   )}
//                 </Upload>
//               </TabPane>
//               {/* <TabPane tab="Select from Gallery" key="gallery">
//                 <Button 
//                   icon={<UploadOutlined />} 
//                   onClick={() => setImageGalleryVisible(true)}
//                   style={{ marginBottom: 16 }}
//                 >
//                   Browse Gallery
//                 </Button>
//                 {imageUrl && (
//                   <div style={{ marginTop: 16 }}>
//                     <Text>Selected Image:</Text>
//                     <img src={imageUrl} alt="Selected" style={{ width: 100, height: 100, objectFit: 'cover', marginLeft: 16 }} />
//                   </div>
//                 )}
//               </TabPane> */}
//             </Tabs>
//           </Form.Item>

//           <Form.Item label="Product Features">
//             <Row gutter={16}>
//               <Col span={8}>
//                 <Form.Item name="isNew" valuePropName="checked" noStyle>
//                   <Switch checkedChildren="New Product" unCheckedChildren="Not New" />
//                 </Form.Item>
//               </Col>
//               <Col span={8}>
//                 <Form.Item name="isHotDeal" valuePropName="checked" noStyle>
//                   <Switch checkedChildren="Hot Deal" unCheckedChildren="Regular" />
//                 </Form.Item>
//               </Col>
//               <Col span={8}>
//                 <Form.Item name="isFeatured" valuePropName="checked" noStyle>
//                   <Switch checkedChildren="Featured" unCheckedChildren="Standard" />
//                 </Form.Item>
//               </Col>
//             </Row>
//           </Form.Item>

//           <Form.Item name="description" label="Description">
//             <TextArea rows={4} placeholder="Enter product description" />
//           </Form.Item>

//           <Form.Item>
//             <Space>
//               <Button type="primary" htmlType="submit">
//                 {editingProduct ? 'Update' : 'Add'}
//               </Button>
//               <Button onClick={() => {
//                 setModalVisible(false);
//                 form.resetFields();
//                 setEditingProduct(null);
//                 setImageUrl('');
//               }}>
//                 Cancel
//               </Button>
//             </Space>
//           </Form.Item>
//         </Form>
//       </Modal>

//       {/* Image Gallery Modal */}
//       <Modal
//         title="Select Image from Gallery"
//         visible={imageGalleryVisible}
//         onCancel={() => setImageGalleryVisible(false)}
//         footer={null}
//         width={700}
//       >
//         <Row gutter={[16, 16]}>
//           {previousImages.map((img, index) => (
//             <Col span={8} key={index}>
//               <Card
//                 hoverable
//                 cover={<img alt={`Gallery ${index + 1}`} src={img} style={{ height: 150, objectFit: 'cover' }} />}
//                 onClick={() => handleSelectFromGallery(img)}
//                 style={{ cursor: 'pointer' }}
//               >
//                 <Card.Meta title={`Image ${index + 1}`} />
//               </Card>
//             </Col>
//           ))}
//         </Row>
//       </Modal>
//     </div>
//   );
// };

// export default ProductsSection


import React, { useState, useEffect } from 'react';
import {
  Layout,
  Menu,
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Space,
  Popconfirm,
  message,
  Row,
  Col,
  Statistic,
  Tag,
  Tabs,
  DatePicker,
  Upload,
  Switch,
  Divider,
  Badge,
  Typography,
  Drawer,
  Image
} from 'antd';
import {
  ShoppingCartOutlined,
  AppstoreOutlined,
  TagsOutlined,
  GiftOutlined,
  DashboardOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  UploadOutlined,
  DollarOutlined,
  ShoppingOutlined,
  UserOutlined,
  BarChartOutlined,
  CloseCircleOutlined,
  SearchOutlined,
  FilterOutlined,
  ClearOutlined
} from '@ant-design/icons';
import { categoryService, productService } from '../services';
import { useApiEnhanced } from '../hooks/useApiEnhanced';
import { toast } from 'react-toastify';

const { Header, Sider, Content } = Layout;
const { Option } = Select;
const { TextArea } = Input;
const { Title, Text } = Typography;
const { TabPane } = Tabs;

const ProductsSection = () => {
  // Pagination state (server-side)
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);

  // Search / filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [tagFilter, setTagFilter] = useState('');

  const {
    data: productsList,
    loading,
    error,
    execute: refetchProducts
  } = useApiEnhanced(
    () => productService.getProducts({
      page: currentPage,
      limit: pageSize,
      sort: '-createdAt',
      search: debouncedSearch || undefined,
      category: categoryFilter || undefined,
      tag: tagFilter || undefined
    }),
    { immediate: false }
  );

  const {
    data: categoriesList,
    loading: categoriesLoading,
    error: categoryError,
    execute: refetchProductsCategory
  } = useApiEnhanced(
    () => categoryService.getCategories({ page: 1, limit: 100 }),
    true
  );

  const { 
    loading: creating, 
    execute: createProduct 
  } = useApiEnhanced(
    (productData) => productService.createProduct(productData),
    { immediate: false }
  );

  const { 
    loading: editing, 
    execute: editProduct 
  } = useApiEnhanced(
    (id, productData) => productService.updateProduct(id, productData),
    { immediate: false }
  );

  const { 
    loading: deleting, 
    execute: deleteProduct 
  } = useApiEnhanced(
    (id) => productService.deleteProduct(id),
    { immediate: false }
  );

  const [products, setProducts] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [existingImages, setExistingImages] = useState([]);
  const [imagesToRemove, setImagesToRemove] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    if (!loading && productsList?.data) {
      setProducts(productsList.data);
      setTotal(productsList.pagination?.total || 0);
    }
  }, [loading, productsList]);

  // Debounce the search box so typing doesn't fire a request per keystroke.
  // The page reset is batched with it so the fetch effect below runs once.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setCurrentPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch whenever the query changes (also covers the initial load)
  useEffect(() => {
    refetchProducts();
  }, [currentPage, pageSize, debouncedSearch, categoryFilter, tagFilter]);

  const handleTableChange = (pagination) => {
    setCurrentPage(pagination.current);
    setPageSize(pagination.pageSize);
  };

  const handleCategoryFilterChange = (value) => {
    setCategoryFilter(value || '');
    setCurrentPage(1);
  };

  const handleTagFilterChange = (value) => {
    setTagFilter(value || '');
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setCategoryFilter('');
    setTagFilter('');
    setCurrentPage(1);
  };

  const hasActiveFilters = searchTerm !== '' || categoryFilter !== '' || tagFilter !== '';

  const handleImageUpload = (info) => {
    const file = info.file.originFileObj || info.file;
    setImageFile(file);
    
    const reader = new FileReader();
    reader.onload = (e) => {
      setImageUrl(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveExistingImage = (imageKey) => {
    setImagesToRemove([...imagesToRemove, imageKey]);
    setExistingImages(existingImages.filter(img => img.key !== imageKey));
    message.success('Image marked for removal');
  };

  const columns = [
    {
      title: 'Image',
      dataIndex: 'images',
      key: 'images',
      render: (images) => (
        <img 
          src={images?.length > 0 ? images[0]?.url : 'https://via.placeholder.com/50'} 
          alt="Product" 
          style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 4 }} 
        />
      ),
    },
    { 
      title: 'Name', 
      dataIndex: 'name', 
      key: 'name' 
    },
    { 
      title: 'SKU', 
      dataIndex: 'sku', 
      key: 'sku',
      render: (sku) => (
        <Tag color="blue">{sku || 'N/A'}</Tag>
      )
    },
    { 
      title: 'Category', 
      dataIndex: 'category', 
      key: 'category', 
      render: (_, record) => `${record?.category?.name || '-'}`
    },
    { 
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `AED ${Number(price || 0).toFixed(2)}`
    },
    { 
      title: 'Stock', 
      dataIndex: 'stock', 
      key: 'stock',
      render: (stock) => (
        <Tag color={stock > 10 ? 'green' : stock > 0 ? 'orange' : 'red'}>
          {stock}
        </Tag>
      )
    },
    {
      title: 'Tags',
      key: 'tags',
      render: (_, record) => (
        <Space size={[0, 8]} wrap>
          {record.isNew && <Tag color="green">New</Tag>}
          {record.isHotDeal && <Tag color="red">Hot Deal</Tag>}
          {record.isFeatured && <Tag color="gold">Featured</Tag>}
        </Space>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={status === 'Active' ? 'green' : 'red'}>{status}</Tag>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small">
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this product?"
            onConfirm={() => handleDelete(record._id)}
          >
            <Button icon={<DeleteOutlined />} danger size="small">
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const handleEdit = (product) => {
    setEditingProduct(product);
    setExistingImages(product.images || []);
    setImagesToRemove([]);
    setImageUrl('');
    setImageFile(null);
    
    form.setFieldsValue({
      ...product,
      category: product.category?._id
    });
    setModalVisible(true);
  };

  const handleDelete = async (id) => {
    try {
      let res = await deleteProduct(id);
      if (!res?.success) return toast.error(res?.message);
      // Deleting shifts every following page, so reload from the server
      refetchProducts();
      toast.success(res?.message || 'Product deleted successfully');
    } catch (error) {
      return toast.error(error?.response?.data?.message);
    }
  };

  const handleSubmit = async (values) => {
    try {
      const formData = new FormData();
      
      formData.append('name', values.name);
      formData.append('description', values.description || '');
      formData.append('price', values.price);
      formData.append('stock', values.stock);
      formData.append('sku', values.sku || '');
      formData.append('isNew', values.isNew || false);
      formData.append('isHotDeal', values.isHotDeal || false);
      formData.append('isFeatured', values.isFeatured || false);
      
      if (imageFile) {
        formData.append('image', imageFile);
      }
      
      if (editingProduct && values.category) {
        formData.append('category', values.category);
      } else {
        formData.append('category', values.category);
      }

      // Send images to remove
      if (imagesToRemove.length > 0) {
        formData.append('imagesToRemove', JSON.stringify(imagesToRemove));
      }

      let result;
      if (editingProduct) {
        result = await editProduct(editingProduct._id, formData);
        if (!result?.success) return toast.error(result?.message || 'Something went wrong!');
        refetchProducts();
        toast.success('Product updated successfully');
      } else {
        result = await createProduct(formData);
        if (!result?.success) return toast.error(result?.message || 'Something went wrong!');
        // Newest first, so the new product lands at the top of page 1
        if (currentPage === 1) refetchProducts();
        else setCurrentPage(1);
        toast.success('Product created successfully');
      }

      // Reset form
      form.resetFields();
      setImageFile(null);
      setImageUrl('');
      setExistingImages([]);
      setImagesToRemove([]);
      setModalVisible(false);
      setEditingProduct(null);
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error(error.response?.data?.message || 'Failed to save product');
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
        <Title level={3}>Products Management</Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => {
            setEditingProduct(null);
            form.resetFields();
            setImageUrl('');
            setExistingImages([]);
            setImagesToRemove([]);
            setImageFile(null);
            setModalVisible(true);
          }}
        >
          Add Product
        </Button>
      </div>

      {/* Search and Filters */}
      <Card
        size="small"
        style={{ marginBottom: 16 }}
        title={
          <Space>
            <FilterOutlined />
            <Text strong>Search & Filters</Text>
          </Space>
        }
        extra={
          hasActiveFilters && (
            <Button size="small" icon={<ClearOutlined />} onClick={clearAllFilters} type="text">
              Clear All
            </Button>
          )
        }
      >
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={24} md={12} lg={12}>
            <Input
              placeholder="Search by Product Name, SKU or ID"
              prefix={<SearchOutlined />}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              allowClear
            />
          </Col>

          <Col xs={24} sm={12} md={6} lg={6}>
            <Select
              placeholder="Category"
              value={categoryFilter || undefined}
              onChange={handleCategoryFilterChange}
              allowClear
              loading={categoriesLoading}
              style={{ width: '100%' }}
            >
              {categoriesList?.data?.map(x => (
                <Option key={x?._id} value={x?._id}>{x?.name}</Option>
              ))}
            </Select>
          </Col>

          <Col xs={24} sm={12} md={6} lg={6}>
            <Select
              placeholder="Tag"
              value={tagFilter || undefined}
              onChange={handleTagFilterChange}
              allowClear
              style={{ width: '100%' }}
            >
              <Option value="new">New</Option>
              <Option value="hotDeal">Hot Deal</Option>
              <Option value="featured">Featured</Option>
            </Select>
          </Col>
        </Row>

        {hasActiveFilters && (
          <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid #f0f0f0' }}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {total} matching product{total === 1 ? '' : 's'}
              {searchTerm && <span> • Searching for: "{searchTerm}"</span>}
            </Text>
          </div>
        )}
      </Card>

      <Table
        columns={columns}
        dataSource={products}
        loading={loading}
        rowKey="_id"
        pagination={{
          current: currentPage,
          pageSize: pageSize,
          total: total,
          showSizeChanger: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} products`,
          pageSizeOptions: ['10', '20', '50', '100']
        }}
        onChange={handleTableChange}
      />

      <Modal
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        visible={modalVisible}
        onCancel={() => {
          setModalVisible(false);
          form.resetFields();
          setEditingProduct(null);
          setImageUrl('');
          setExistingImages([]);
          setImagesToRemove([]);
          setImageFile(null);
        }}
        footer={null}
        width={700}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="name" label="Product Name" rules={[{ required: true, message: 'Please enter product name' }]}>
                <Input placeholder="Enter product name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item 
                name="sku" 
                label="SKU (Stock Keeping Unit)" 
                rules={[{ required: true, message: 'Please enter SKU' }]}
                tooltip="Unique identifier for this product"
              >
                <Input placeholder="e.g., PROD-BLU-M-001" />
              </Form.Item>
            </Col>
          </Row>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="category" label="Category" rules={[{ required: true, message: 'Please select category' }]}>
                <Select placeholder="Select category" loading={categoriesLoading}>
                  {categoriesList?.data?.map(x => (
                    <Option key={x?._id} value={x?._id}>{x?.name}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="price" label="Price" rules={[{ required: true, message: 'Please enter price' }]}>
                <InputNumber style={{ width: '100%' }} placeholder="Enter price" min={0} addonBefore="AED" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="stock" label="Stock" rules={[{ required: true, message: 'Please enter stock' }]}>
                <InputNumber style={{ width: '100%' }} placeholder="Enter stock quantity" min={0} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="Product Images">
            {/* Show existing images if editing */}
            {editingProduct && existingImages.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <Text strong>Existing Images:</Text>
                <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                  {existingImages.map((img, index) => (
                    <div key={index} style={{ position: 'relative' }}>
                      <Image
                        src={img.url}
                        alt={`Product ${index + 1}`}
                        style={{ width: 100, height: 100, objectFit: 'cover', borderRadius: 4 }}
                      />
                      <Button
                        type="primary"
                        danger
                        size="small"
                        icon={<CloseCircleOutlined />}
                        style={{ position: 'absolute', top: -8, right: -8 }}
                        onClick={() => handleRemoveExistingImage(img.key)}
                      />
                    </div>
                  ))}
                </div>
                <Divider />
              </div>
            )}

            {/* Upload new image */}
            <Upload
              name="image"
              listType="picture-card"
              className="avatar-uploader"
              showUploadList={false}
              beforeUpload={() => false}
              onChange={handleImageUpload}
            >
              {imageUrl ? (
                <img src={imageUrl} alt="New Product" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div>
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>Upload New</div>
                </div>
              )}
            </Upload>
          </Form.Item>

          <Form.Item label="Product Features">
            <Row gutter={16}>
              <Col span={8}>
                <Form.Item name="isNew" valuePropName="checked" noStyle>
                  <Switch checkedChildren="New Product" unCheckedChildren="Not New" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="isHotDeal" valuePropName="checked" noStyle>
                  <Switch checkedChildren="Hot Deal" unCheckedChildren="Regular" />
                </Form.Item>
              </Col>
              <Col span={8}>
                <Form.Item name="isFeatured" valuePropName="checked" noStyle>
                  <Switch checkedChildren="Featured" unCheckedChildren="Standard" />
                </Form.Item>
              </Col>
            </Row>
          </Form.Item>

          <Form.Item name="description" label="Description">
            <TextArea rows={4} placeholder="Enter product description" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit" loading={creating || editing}>
                {editingProduct ? 'Update Product' : 'Add Product'}
              </Button>
              <Button onClick={() => {
                setModalVisible(false);
                form.resetFields();
                setEditingProduct(null);
                setImageUrl('');
                setExistingImages([]);
                setImagesToRemove([]);
                setImageFile(null);
              }}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ProductsSection;