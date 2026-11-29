import { useState } from "react";
import { ScrollView, Text, View } from "react-native";

import {
  Bell,
  Home,
  Search,
  Settings,
  Trash2,
  User,
} from "lucide-react-native";

import Row from "@/components/grid/row";
import Accordion from "@/components/ui/accordion";
import Alert from "@/components/ui/alert";
import Badge from "@/components/ui/badge";
import Breadcrumb from "@/components/ui/breadcrumb";
import Button from "@/components/ui/button";
import Card from "@/components/ui/card";
import Check from "@/components/ui/check";
import FormControl from "@/components/ui/form-control";
import Icon from "@/components/ui/icon";
import Image from "@/components/ui/image";
import InputGroup from "@/components/ui/input-group";
import ListGroup from "@/components/ui/list-group";
import Modal from "@/components/ui/modal";
import Progress from "@/components/ui/progress";
import Radio from "@/components/ui/radio";
import Range from "@/components/ui/range";
import Select from "@/components/ui/select";
import Spinner from "@/components/ui/spinner";
import Table from "@/components/ui/table";
import Tabs from "@/components/ui/tabs";
import Validation from "@/components/ui/validation";

export default function Index() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [checked, setChecked] = useState(false);
  const [gender, setGender] = useState("male");
  const [range, setRange] = useState(50);
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ScrollView className="flex-1 bg-slate-100">
      <View className="p-5">
        <Text className="text-3xl font-bold text-slate-800">UI Components</Text>

        <Text className="mt-1 text-slate-500">
          React Native + Expo + NativeWind
        </Text>

        <View className="mt-6 gap-6">
          {/* Breadcrumb */}
          <View>
            <Text className="mb-3 text-xl font-bold">Breadcrumb</Text>
            <Breadcrumb
              items={[
                { label: "Home" },
                { label: "Components" },
                { label: "Dashboard" },
              ]}
            />
          </View>

          {/* Button */}
          <View>
            <Text className="mb-3 text-xl font-bold">Button</Text>
            <Row gutterX={8} gutterY={8}>
              <Button variant="primary">Primary</Button>
              <Button variant="success">Success</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="warning">Warning</Button>
            </Row>
          </View>

          {/* Badge */}
          <View>
            <Text className="mb-3 text-xl font-bold">Badge</Text>
            <Row gutterX={8}>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="warning">Warning</Badge>
            </Row>
          </View>

          {/* Alert */}
          <View>
            <Text className="mb-3 text-xl font-bold">Alert</Text>
            <View className="gap-2">
              <Alert variant="success" title="Success">
                Data berhasil disimpan.
              </Alert>

              <Alert variant="danger" title="Error">
                Terjadi kesalahan.
              </Alert>
            </View>
          </View>

          {/* Card */}
          <View>
            <Text className="mb-3 text-xl font-bold">Card</Text>
            <Card>
              <Card.Header>
                <Text className="font-bold">Card Header</Text>
              </Card.Header>

              <Image
                source={{
                  uri: "https://picsum.photos/800/400",
                }}
                className="w-100 card-img-top"
                style={{ height: 160 }}
              />

              <Card.Body>
                <Text className="text-lg font-bold">Card Title</Text>
                <Text className="mt-2 text-slate-500">
                  Contoh penggunaan komponen Card.
                </Text>
              </Card.Body>

              <Card.Footer>
                <Text className="text-slate-500">Card Footer</Text>
              </Card.Footer>
            </Card>
          </View>

          {/* Accordion */}
          <View>
            <Text className="mb-3 text-xl font-bold">Accordion</Text>
            <Accordion title="Apa itu React Native?">
              <Text>
                Framework untuk membuat aplikasi mobile menggunakan React.
              </Text>
            </Accordion>
          </View>

          {/* List Group */}
          <View>
            <Text className="mb-3 text-xl font-bold">List Group</Text>

            <ListGroup>
              <ListGroup.Item active>Home</ListGroup.Item>
              <ListGroup.Item>Profile</ListGroup.Item>
              <ListGroup.Item>Settings</ListGroup.Item>
              <ListGroup.Item disabled>Disabled</ListGroup.Item>
            </ListGroup>

            <Text className="mb-3 mt-4 font-semibold text-slate-700">
              List Group Variants
            </Text>

            <ListGroup>
              <ListGroup.Item variant="success">Berhasil</ListGroup.Item>
              <ListGroup.Item variant="danger">Gagal</ListGroup.Item>
              <ListGroup.Item variant="warning">Peringatan</ListGroup.Item>
              <ListGroup.Item variant="info">Informasi</ListGroup.Item>
            </ListGroup>
          </View>

          {/* Progress */}
          <View>
            <Text className="mb-3 text-xl font-bold">Progress</Text>

            <View className="gap-4 rounded-xl bg-white p-4">
              <View className="gap-2">
                <Text className="font-medium text-slate-700">Primary</Text>
                <Progress value={75} showLabel />
              </View>

              <View className="gap-2">
                <Text className="font-medium text-slate-700">Success</Text>
                <Progress value={90} variant="success" showLabel />
              </View>

              <View className="gap-2">
                <Text className="font-medium text-slate-700">Warning</Text>
                <Progress value={45} variant="warning" showLabel />
              </View>

              <View className="gap-2">
                <Text className="font-medium text-slate-700">Danger</Text>
                <Progress value={30} variant="danger" showLabel />
              </View>

              <View className="gap-2">
                <Text className="font-medium text-slate-700">
                  Custom Height
                </Text>
                <Progress value={65} variant="info" height={24} showLabel />
              </View>
            </View>
          </View>

          {/* Spinner */}
          <View>
            <Text className="mb-3 text-xl font-bold">Spinner</Text>

            <View className="gap-4 rounded-xl bg-white p-4">
              <Row gutterX={20} alignItems="center">
                <Spinner size="sm" />
                <Spinner size="md" />
                <Spinner size="lg" />
              </Row>

              <Spinner variant="success" label="Memuat data..." />
              <Spinner variant="danger" label="Terjadi kesalahan" />
              <Spinner variant="warning" label="Mohon tunggu..." />
            </View>
          </View>

          {/* Icon */}
          <View>
            <Text className="mb-3 text-xl font-bold">Lucide Icons</Text>

            <View className="rounded-xl bg-white p-4">
              <Row gutterX={20} gutterY={20} alignItems="center">
                <View className="items-center gap-2">
                  <Icon icon={Home} size={28} />
                  <Text className="text-xs text-slate-500">Home</Text>
                </View>

                <View className="items-center gap-2">
                  <Icon icon={User} size={28} color="#2563eb" />
                  <Text className="text-xs text-slate-500">User</Text>
                </View>

                <View className="items-center gap-2">
                  <Icon icon={Settings} size={28} />
                  <Text className="text-xs text-slate-500">Settings</Text>
                </View>

                <View className="items-center gap-2">
                  <Icon icon={Search} size={28} />
                  <Text className="text-xs text-slate-500">Search</Text>
                </View>

                <View className="items-center gap-2">
                  <Icon icon={Bell} size={28} color="#ca8a04" />
                  <Text className="text-xs text-slate-500">Bell</Text>
                </View>

                <View className="items-center gap-2">
                  <Icon icon={Trash2} size={28} color="#dc2626" />
                  <Text className="text-xs text-slate-500">Trash</Text>
                </View>
              </Row>
            </View>
          </View>

          {/* Form Controls */}
          <View>
            <Text className="mb-3 text-xl font-bold">Form Controls</Text>

            <View className="gap-4 rounded-xl bg-white p-4">
              <FormControl
                label="Nama"
                placeholder="Masukkan nama"
                value={name}
                onChangeText={setName}
              />

              <FormControl
                label="Email"
                placeholder="Masukkan email"
                value={email}
                onChangeText={setEmail}
              />

              <Select
                label="Kategori"
                placeholder="Pilih kategori"
                value={category}
                onChange={setCategory}
                options={[
                  { label: "Teknologi", value: "technology" },
                  { label: "Bisnis", value: "business" },
                  { label: "Pendidikan", value: "education" },
                ]}
              />

              <Check
                checked={checked}
                onChange={setChecked}
                label="Saya menyetujui persyaratan"
              />

              <Radio
                value={gender}
                onChange={setGender}
                options={[
                  { label: "Laki-laki", value: "male" },
                  { label: "Perempuan", value: "female" },
                ]}
              />

              <Range
                value={range}
                onChange={setRange}
                min={0}
                max={100}
                label="Range"
                showValue
              />

              <InputGroup
                prepend={<Text className="text-slate-500">Rp</Text>}
                placeholder="Masukkan nominal"
                keyboardType="numeric"
              />

              <Validation status="invalid" message="Contoh pesan validasi." />

              <Button variant="primary">Submit</Button>
            </View>
          </View>

          {/* Tabs */}
          <View>
            <Text className="mb-3 text-xl font-bold">Tabs</Text>

            <View className="rounded-xl bg-white p-4">
              <Tabs
                items={[
                  {
                    label: "Home",
                    value: "home",
                    content: <Text>Home Content</Text>,
                  },
                  {
                    label: "Profile",
                    value: "profile",
                    content: <Text>Profile Content</Text>,
                  },
                  {
                    label: "Settings",
                    value: "settings",
                    content: <Text>Settings Content</Text>,
                  },
                ]}
              />
            </View>
          </View>

          {/* Table */}
          <View>
            <Text className="mb-3 text-xl font-bold">Table</Text>

            <Table
              bordered
              striped
              columns={[
                { key: "id", label: "ID", width: 60 },
                { key: "name", label: "Nama", width: 140 },
                { key: "status", label: "Status", width: 120 },
              ]}
              data={[
                {
                  id: 1,
                  name: "John",
                  status: "Active",
                },
                {
                  id: 2,
                  name: "Jane",
                  status: "Inactive",
                },
                {
                  id: 3,
                  name: "Robert",
                  status: "Active",
                },
              ]}
            />
          </View>

          {/* Modal */}
          <View>
            <Text className="mb-3 text-xl font-bold">Modal</Text>

            <Button onPress={() => setModalVisible(true)}>Open Modal</Button>

            <Modal
              visible={modalVisible}
              onClose={() => setModalVisible(false)}
              title="Example Modal"
            >
              <Text className="text-slate-600">
                Ini adalah contoh penggunaan Modal.
              </Text>
            </Modal>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
